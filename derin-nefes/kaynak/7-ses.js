// Ses: hepsi kodla üretilir. Bölge başına ortam, derinlik uğultusu, nefes, kabarcık, kısa olay sesleri.
const ORTAM = [ // gürültü süzgeci Hz, gürültü gücü, kalış sesleri Hz, tını, güç
  [700, .10, [196, 294], 'sine', .018], [420, .10, [147, 220, 294], 'triangle', .016], [900, .07, [220, 330, 415], 'sine', .018], [300, .11, [98, 116.5, 147], 'triangle', .022], [240, .07, [82, 123], 'sine', .030],
  [180, .07, [110, 164.8, 246.9, 311], 'sine', .024], [1300, .09, [130.8, 196, 293.7], 'sine', .017], [130, .22, [55, 58.3], 'sawtooth', .012], [160, .08, [73.4, 87.3, 110], 'triangle', .026], [95, .16, [41.2, 61.7, 65.4], 'sine', .050]];
class Ses {
  constructor() { this.kapali = false; this.c = null; this.z = -1; this.son = {}; }
  ac() { if (this.c) { if (this.c.state !== 'running') this.c.resume().catch(() => {}); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { this.c = new A(); } catch (e) { return; } const c = this.c;
    this.ana = c.createGain(); this.ana.gain.value = this.kapali ? 0 : .9; const s = c.createDynamicsCompressor(); this.ana.connect(s); s.connect(c.destination);
    const n = c.sampleRate * 3 | 0, b = this.gur = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let k = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; k = k * .97 + w * .03; d[i] = w * .35 + k * 3; } for (let i = 0; i < 4000; i++) { const u = i / 4000; d[i] = d[i] * u + d[n - 4000 + i] * (1 - u); }
    this.su = c.createBiquadFilter(); this.su.type = 'lowpass'; this.su.frequency.value = 18000; this.su.connect(this.ana);    // su altında her şey boğuklaşır
    const e = this.yanki = c.createDelay(1); e.delayTime.value = .31; const g = c.createGain(); g.gain.value = .32; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100; e.connect(f); f.connect(g); g.connect(e); g.connect(this.ana); this.yk = c.createGain(); this.yk.gain.value = .25; this.yk.connect(e);
    this.ug = c.createOscillator(); this.ug.type = 'sine'; this.ug.frequency.value = 48; this.ugG = c.createGain(); this.ugG.gain.value = 0; this.ug.connect(this.ugG); this.ugG.connect(this.ana); this.ug.start(); this.ug2 = c.createOscillator(); this.ug2.frequency.value = 48.7; this.ug2.connect(this.ugG); this.ug2.start(); }
  sustur(k) { this.kapali = k; if (this.c) this.ana.gain.setTargetAtTime(k ? 0 : .9, this.c.currentTime, .05); }
  ortam(z) { if (!this.c || z === this.z) return; const c = this.c, t = c.currentTime; if (this.o) { const e = this.o; e.g.gain.setTargetAtTime(0, t, 1.1); setTimeout(() => e.l.forEach(q => { try { q.stop(); } catch (e) {} }), 6000); } this.z = z; const g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, t, 1.3); g.connect(this.ana); const l = [], O = z < 0 ? [520, .10, [], 'sine', 0] : ORTAM[z];
    const s = c.createBufferSource(); s.buffer = this.gur; s.loop = true; const f = c.createBiquadFilter(); f.type = z === 6 ? 'bandpass' : 'lowpass'; f.frequency.value = O[0]; f.Q.value = z === 6 ? 2.2 : .6; const a = c.createGain(); a.gain.value = O[1]; const lf = c.createOscillator(), lg = c.createGain(); lf.frequency.value = z === 9 ? 1 / 12 : z < 1 ? .16 : .07; lg.gain.value = O[1] * .6; lf.connect(lg); lg.connect(a.gain); lf.start(); s.connect(f); f.connect(a); a.connect(g); s.start(); l.push(s, lf);
    O[2].forEach((h, i) => { const o = c.createOscillator(); o.type = O[3]; o.frequency.value = h; o.detune.value = (i - 1) * 5; const q = c.createGain(); q.gain.value = O[4]; const w = c.createOscillator(), wg = c.createGain(); w.frequency.value = .05 + i * .031; wg.gain.value = O[4] * .85; w.connect(wg); wg.connect(q.gain); w.start(); o.connect(q); q.connect(g); q.connect(this.yk); o.start(); l.push(o, w); }); this.o = { g, l }; this.kon = 2; }
  // tek vuruş: ton ve gürültü
  ton(h, s, g, { tip = 'sine', h2, bas = .005, gec = 0, yk = 0 } = {}) { const c = this.c; if (!c || this.kapali) return; const t = c.currentTime + gec, o = c.createOscillator(), q = c.createGain(); o.type = tip; o.frequency.setValueAtTime(h, t); if (h2) o.frequency.exponentialRampToValueAtTime(h2, t + s); q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(g, t + bas); q.gain.exponentialRampToValueAtTime(.0001, t + s); o.connect(q); q.connect(this.su); if (yk) q.connect(this.yk); o.start(t); o.stop(t + s + .05); }
  hisir(f, s, g, { tip = 'bandpass', q = 1, f2, bas = .01, gec = 0, yk = 0 } = {}) { const c = this.c; if (!c || this.kapali) return; const t = c.currentTime + gec, b = c.createBufferSource(), x = c.createBiquadFilter(), v = c.createGain(); b.buffer = this.gur; x.type = tip; x.Q.value = q; x.frequency.setValueAtTime(f, t); if (f2) x.frequency.exponentialRampToValueAtTime(f2, t + s); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + bas); v.gain.exponentialRampToValueAtTime(.0001, t + s); b.connect(x); x.connect(v); v.connect(this.su); if (yk) v.connect(this.yk); b.start(t, Math.random() * 2); b.stop(t + s + .05); }
  sik(k, ara) { const t = performance.now(); if (t - (this.son[k] || 0) < ara) return true; this.son[k] = t; return false; }
  kabarcik(n = 6, g = .05) { for (let i = 0; i < n; i++) this.ton(260 + Math.random() * 520, .07 + Math.random() * .06, g * (.5 + Math.random()), { h2: 700 + Math.random() * 900, gec: i * .055 + Math.random() * .05 }); }
  nefesVer() { this.hisir(700, .9, .07, { f2: 380, bas: .15 }); this.kabarcik(9, .035); this.hisir(1500, 1.0, .05, { f2: 2300, q: 2.4, bas: .45, gec: 1.5 }); }
  cal(k, v = 0) {
    if (!this.c || this.kapali) return;
    switch (k) {
      case 'kazi': if (!this.sik(k, 80)) this.hisir(900 + Math.random() * 900, .09, .14, { q: 2 }); break;
      case 'kes': if (!this.sik(k, 90)) { this.hisir(2600 + Math.random() * 1500, .07, .08, { q: 5 }); this.ton(1200 + Math.random() * 500, .05, .012, { tip: 'triangle' }); } break;
      case 'kir': this.hisir(500, .5, .4, { tip: 'lowpass', f2: 120 }); this.ton(95, .3, .2, { h2: 45 }); break;
      case 'al': { const h = 392 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21][Math.min(9, v * .7 | 0)] / 12); this.ton(h, .5, .10, { yk: 1 }); this.ton(h * 1.5, .6, .055, { gec: .07, yk: 1 }); this.ton(h * 4, .15, .015); break; }
      case 'dolu': this.ton(150, .25, .16, { tip: 'triangle', h2: 95 }); break;
      case 'sat': for (let i = 0; i < 7; i++) this.ton(2100 + Math.random() * 1900, .12, .035, { gec: i * .05, tip: 'triangle' }); this.ton(523, .4, .08, { gec: .3, yk: 1 }); this.ton(784, .6, .08, { gec: .4, yk: 1 }); break;
      case 'can': case 'kaydet': for (const [m, g] of [[1, .16], [2.01, .08], [2.76, .06], [5.4, .025]]) this.ton(330 * m, 2.6 / Math.sqrt(m), g, { yk: 1 }); break;
      case 'doldu': this.hisir(2400, 1.1, .16, { f2: 3800, q: .8, bas: .2 }); break;
      case 'donanim': this.hisir(3000, .12, .14, { q: 4 }); [262, 392, 523].forEach((h, i) => this.ton(h, .7, .09, { gec: .1 + i * .09, tip: 'triangle', yk: 1 })); break;
      case 'kuruldu': [0, .16, .32].forEach(g => { this.ton(180, .09, .2, { tip: 'triangle', h2: 110, gec: g }); this.hisir(1500, .06, .1, { gec: g }); }); [262, 330, 392, 523].forEach((h, i) => this.ton(h, 1, .08, { gec: .5 + i * .12, yk: 1 })); break;
      case 'urun': this.ton(1050, .5, .06, { tip: 'triangle', yk: 1 }); this.ton(1575, .4, .03, { gec: .02 }); break;
      case 'takas': this.ton(330, .2, .09, { tip: 'triangle' }); this.ton(440, .35, .09, { tip: 'triangle', gec: .12, yk: 1 }); break;
      case 'tik': this.ton(520, .05, .05, { tip: 'triangle' }); break;
      case 'olmaz': this.ton(170, .14, .1, { tip: 'triangle' }); this.ton(140, .18, .1, { tip: 'triangle', gec: .1 }); break;
      case 'hasar': this.ton(130, .35, .35, { h2: 50 }); this.hisir(600, .25, .28, { f2: 200 }); break;
      case 'olum': this.ton(220, 2.4, .2, { h2: 55, yk: 1 }); this.kabarcik(22, .05); break;
      case 'havaAz': [0, .28].forEach(g => this.ton(660, .22, .13, { gec: g, tip: 'triangle' })); break;
      case 'kalp': this.ton(62, .16, .4, { h2: 42 }); this.ton(55, .16, .3, { h2: 38, gec: .2 }); break;
      case 'kopek': this.ton(73, 1.1, .3, { tip: 'sawtooth', h2: 87, bas: .3 }); break;
      case 'savas': [55, 58.3, 82.4].forEach((h, i) => this.ton(h, 2.6, .18, { tip: 'sawtooth', bas: .4, gec: i * .1, yk: 1 })); break;
      case 'isaret': this.ton(220, .4, .12, { tip: 'triangle', h2: 330 }); break;
      case 'vurus': this.hisir(300, .5, .4, { tip: 'lowpass', f2: 80 }); this.ton(70, .45, .35, { h2: 32 }); break;
      case 'yorgun': [440, 554, 659].forEach((h, i) => this.ton(h, .5, .08, { gec: i * .08, yk: 1 })); break;
      case 'zafer': [262, 330, 392, 523, 659].forEach((h, i) => this.ton(h, 1.6, .09, { gec: i * .16, tip: 'triangle', yk: 1 })); break;
      case 'bul': [392, 494, 587, 740].forEach((h, i) => this.ton(h, 1.1, .07, { gec: i * .11, yk: 1 })); break;
      case 'su': this.hisir(900, .7, .35, { tip: 'lowpass', f2: 250 }); this.kabarcik(8, .05); break;
      case 'bolge': [147, 220, 294].forEach((h, i) => this.ton(h, 3, .10, { bas: .8, gec: i * .25, yk: 1 })); break;
      case 'patla': this.hisir(400, 1.4, .9, { tip: 'lowpass', f2: 50 }); this.ton(60, 1.2, .6, { h2: 25 }); break;
      case 'fisek': this.hisir(3500, 1.6, .16, { f2: 1200 }); break;
      case 'zincir': this.hisir(2500, .4, .3, { q: 6 }); this.ton(98, 2.5, .4, { h2: 49, yk: 1 }); break;
      case 'son': [65.4, 98, 130.8, 196, 261.6, 392].forEach((h, i) => this.ton(h, 7, .10, { bas: 2, gec: i * .5, yk: 1 })); break;
    }
  }
  adim(dt, O) { // sürekli değişen kısım
    if (!this.c) return; const K = O.K, t = this.c.currentTime, d = Math.max(0, K.y), alt = K.mod === 'yuz' && K.y > .4; this.ortam(alt ? bolgeNo(d) : -1);
    this.su.frequency.setTargetAtTime(alt ? Math.max(1500, 5200 - d * 6) : 18000, t, .15); this.ugG.gain.setTargetAtTime(alt ? .015 + Math.min(.13, d * .00028) : 0, t, .6); this.ug.frequency.setTargetAtTime(54 - d * .035, t, 1); this.ug2.frequency.setTargetAtTime(54.6 - d * .034, t, 1);
    if (alt && O.uyar.h2 || O.S.can < O.enCan() * .25) { if (!this.sik('kalp', 900)) this.cal('kalp'); }
    if ((this.kon -= dt) < 0) { const z = this.z; this.kon = 3 + Math.random() * 5; const R = Math.random; if (z === -1) { this.ton(950 + R() * 300, .28, .018, { h2: 700, tip: 'triangle', yk: 1 }); this.ton(1050, .3, .018, { h2: 720, tip: 'triangle', gec: .35, yk: 1 }); } else if (z === 0) this.kabarcik(4, .02); else if (z === 1) this.ton(170 + R() * 60, .8, .035, { h2: 130, tip: 'triangle', bas: .2, yk: 1 }); else if (z === 2) for (let i = 0; i < 12; i++) this.hisir(4200 + R() * 2500, .015, .09, { q: 8, gec: R() * 1.6 }); else if (z === 3) this.ton(88 + R() * 50, 2.2, .06, { tip: 'sawtooth', h2: 70, bas: .7, yk: 1 }); else if (z === 4) { this.ton(1100 + R() * 500, .12, .06, { h2: 1900, yk: 1 }); this.ton(900, .1, .04, { h2: 1500, gec: .5, yk: 1 }); } else if (z === 5) this.ton(330 + R() * 220, 2.5, .035, { h2: 250 + R() * 300, bas: .9, yk: 1 }); else if (z === 6) { this.hisir(3200, .05, .25, { q: 9, yk: 1 }); this.ton(1800, .5, .025, { h2: 500, yk: 1 }); } else if (z === 7) { this.hisir(110, 2.2, .4, { tip: 'lowpass', bas: .8 }); } else if (z === 8) this.ton(110 + R() * 40, 4, .06, { h2: 165, bas: 1.4, yk: 1 }); else { this.ton(36, 5, .22, { h2: 30, bas: 2.2 }); this.hisir(160, 5, .16, { tip: 'lowpass', bas: 2.4 }); } }
  }
}
