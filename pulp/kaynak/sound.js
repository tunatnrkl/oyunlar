// Pulp! sound: everything is synthesised, plus a small band that gets busier with the action.
(function () {
'use strict';
let ac, out, mus, noise, on = true, nextT = 0, beat = 0, heat = 0, playing = false, last = 0, lastB = 0, cnt = 0;
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function init() {
  if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { ac = new C(); } catch (e) { return; }
  const cp = ac.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 6; cp.connect(ac.destination); out = ac.createGain(); out.gain.value = on ? .75 : 0; out.connect(cp); mus = ac.createGain(); mus.gain.value = .5; mus.connect(out);
  noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
const ok = () => ac && on && ac.state === 'running';
function tone(f, o = {}) { if (!ok()) return; const t = o.time || ac.currentTime + (o.at || 0), g = ac.createGain(), s = ac.createOscillator(), D = o.dur || .2; s.type = o.type || 'triangle'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + (o.sl || D)); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.v || .15, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + D); s.connect(g); g.connect(o.m ? mus : out); s.start(t); s.stop(t + D + .03); }
function hiss(o = {}) { if (!ok()) return; const t = o.time || ac.currentTime + (o.at || 0), g = ac.createGain(), s = ac.createBufferSource(), f = ac.createBiquadFilter(), D = o.dur || .12; s.buffer = noise; f.type = o.ft || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(o.f || 900, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + D); g.gain.setValueAtTime(o.v || .3, t); g.gain.exponentialRampToValueAtTime(.0001, t + D); s.connect(f); f.connect(g); g.connect(o.m ? mus : out); s.start(t, Math.random() * .5); s.stop(t + D + .02); }
const SC = [0, 2, 4, 7, 9], CH = [48, 45, 41, 43];
function band() { // look-ahead scheduler, called every frame
  if (!ok() || !playing) { nextT = 0; return; } const now = ac.currentTime; if (!nextT || nextT < now - .3) nextT = now + .05;
  while (nextT < now + .14) {
    const s = beat % 16, bar = Math.floor(beat / 16) % 4, r = CH[bar], T = { time: nextT, m: 1 };
    if (s % 4 === 0) tone(150, { ...T, to: 45, sl: .09, dur: .16, type: 'sine', v: .5 }); if (s % 8 === 4 && heat > .15) hiss({ ...T, f: 1800, dur: .1, v: .22 }); if (s % 2 === 0 && heat > .3 || heat > .8) hiss({ ...T, f: 8000, ft: 'highpass', dur: .035, v: s % 4 === 2 ? .13 : .06 });
    if ([0, 3, 6, 8, 11, 14].includes(s)) tone(hz(r - 12 + (s === 14 ? 7 : 0)), { ...T, dur: .17, v: .26 }); if ([2, 5, 10, 13].includes(s)) for (const i of [0, 4, 7]) tone(hz(r + 12 + (bar === 1 && i === 4 ? 3 : i)), { ...T, dur: .09, v: .05, type: 'square' });
    if (heat > .5 && [0, 2, 3, 6, 8, 10, 12, 15].includes(s)) tone(hz(72 + SC[(beat * 7 + bar * 3) % 5]), { ...T, dur: .13, v: .08 });
    beat++; nextT += 60 / (118 + heat * 34) / 4;
  }
}
window.Snd = { init, band, get on() { return on; }, set(v) { on = v; if (out) out.gain.value = v ? .75 : 0; }, play(v) { playing = v; }, heat(v) { heat = v; },
  hit(d) { hiss({ f: 500, dur: .06, v: .16 }); tone(170, { to: 90, dur: .07, v: .14 }); },
  kill(combo, big) { const n = performance.now(); if (n - last > 35) { last = n; cnt = 0; } if (++cnt > 3) return; const i = Math.max(0, combo - 1), tier = Math.min(19, Math.floor(combo / 10)), m = 60 + tier + SC[(i % 10) % 5] + (i % 10 > 4 ? 12 : 0); /* runs up the scale, each multiplier step starts a semitone higher */ hiss({ f: 1500, to: 280, dur: big ? .3 : .13, v: big ? .6 : .32 }); tone(hz(m), { v: .15, dur: .2 }); tone(hz(m) * 2, { v: .05, dur: .12, type: 'sine' }); },
  tier(x) { const m = 72 + Math.min(19, x); [0, 7, 12].forEach((d, i) => tone(hz(m + d), { at: i * .045, v: .14, dur: .18, type: 'square' })); },
  lost() { [67, 62, 55].forEach((m, i) => tone(hz(m), { at: i * .09, v: .17, dur: .22, type: 'sawtooth' })); },
  thump() { tone(75, { to: 42, dur: .12, v: .5, type: 'sine' }); tone(70, { to: 40, at: .16, dur: .12, v: .35, type: 'sine' }); },
  ready(k) { tone(660 + k * 660, { dur: .07, v: .1, type: 'square' }); },
  calm() { hiss({ f: 5000, to: 250, dur: .45, v: .28 }); tone(520, { to: 130, dur: .45, v: .14 }); },
  bowl(n) { const t = performance.now(); if (t - lastB < 60) return; lastB = t; tone(620 + Math.min(n, 8) * 130, { to: 260, dur: .06, v: .13 }); hiss({ f: 2200, dur: .03, v: .12 }); },
  seed() { tone(1500 + Math.random() * 500, { dur: .05, v: .05, type: 'sine' }); }, boom() { hiss({ f: 700, to: 90, dur: .35, v: .55, ft: 'lowpass' }); tone(110, { to: 38, dur: .3, v: .35, type: 'sine' }); }, zap() { tone(1400, { to: 300, dur: .09, v: .05, type: 'sawtooth' }); },
  level() { [60, 64, 67, 72, 76].forEach((m, i) => tone(hz(m), { at: i * .055, v: .16, dur: .25 })); }, pick() { [67, 72, 79].forEach((m, i) => tone(hz(m), { at: i * .05, v: .15, dur: .22 })); }, tap() { tone(520, { v: .1, dur: .07 }); },
  ouch() { tone(300, { to: 90, dur: .3, v: .3, type: 'sawtooth' }); hiss({ f: 400, dur: .2, v: .3 }); }, boss() { [40, 40, 41, 40].forEach((m, i) => tone(hz(m), { at: i * .2, v: .3, dur: .3, type: 'sawtooth' })); }, frenzy() { for (let i = 0; i < 10; i++) tone(hz(60 + i * 2), { at: i * .035, v: .13, dur: .2, type: 'square' }); hiss({ f: 300, to: 6000, dur: .5, v: .3 }); },
  gold() { [84, 88, 91, 96].forEach((m, i) => tone(hz(m), { at: i * .06, v: .1, dur: .25, type: 'sine' })); }, gift(i) { tone(hz(67 + i * 3), { v: .17, dur: .4 }); tone(hz(79 + i * 3), { v: .08, dur: .4, type: 'sine' }); }, dead() { [64, 60, 57, 52, 48].forEach((m, i) => tone(hz(m), { at: i * .13, v: .18, dur: .35 })); },
  win() { [60, 64, 67, 72, 67, 72, 76, 79].forEach((m, i) => { tone(hz(m), { at: i * .11, v: .16, dur: .4 }); tone(hz(m - 12), { at: i * .11, v: .1, dur: .4 }); }); }, count(k) { tone(500 + k * 700, { dur: .04, v: .06, type: 'sine' }); } };
})();
