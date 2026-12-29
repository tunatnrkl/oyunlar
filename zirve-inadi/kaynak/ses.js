// Sesler: bütün sesler kodla üretilir. Her bölgenin kendi rüzgârı ve sakin müziği vardır.
const Ses = (() => {
  let ac = null, ana, muz, efk, ruz, ruzF, ruzG, gur, z = 0, sonra = 0, adim = 0, acik = true, muzik = true, titre = true, susT = null;
  const B = [ // kök nota, dizi, tempo(sn), dalga, rüzgâr frekansı, rüzgâr gücü
    [261.6, [0, 2, 4, 7, 9], .62, 'triangle', 420, .05], [246.9, [0, 3, 5, 7, 10], .6, 'triangle', 600, .06], [293.7, [0, 2, 5, 7, 9], .5, 'sine', 1300, .1], [329.6, [0, 2, 4, 7, 11], .66, 'triangle', 800, .1],
    [220, [0, 1, 5, 7, 8], .85, 'sine', 300, .05], [349.2, [0, 2, 4, 7, 9], .75, 'sine', 900, .08], [392, [0, 4, 7, 9, 11], .8, 'sine', 1500, .06], [293.7, [0, 3, 5, 7, 10], .56, 'triangle', 1100, .16],
    [196, [0, 3, 5, 6, 10], .7, 'triangle', 500, .15], [329.6, [0, 3, 7, 8, 10], .9, 'sine', 700, .07], [440, [0, 2, 4, 7, 9], .95, 'sine', 380, .05], [523.3, [0, 4, 7, 11, 14], 1.05, 'sine', 260, .05]];
  function basla() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try { ac = new A(); } catch (e) { return; } ana = ac.createGain(); ana.gain.value = acik ? .8 : 0; const k = ac.createDynamicsCompressor(); ana.connect(k); k.connect(ac.destination); muz = ac.createGain(); muz.gain.value = muzik ? .5 : 0; muz.connect(ana); efk = ac.createGain(); efk.gain.value = .9; efk.connect(ana);
    gur = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    ruz = ac.createBufferSource(); ruz.buffer = gur; ruz.loop = true; ruzF = ac.createBiquadFilter(); ruzF.type = 'bandpass'; ruzF.Q.value = .8; ruzG = ac.createGain(); ruzG.gain.value = 0; ruz.connect(ruzF); ruzF.connect(ruzG); ruzG.connect(ana); ruz.start(); sonra = ac.currentTime + .3;
  }
  function nota(f, t, s, g, dalga, hedef, kay) { const o = ac.createOscillator(), v = ac.createGain(); o.type = dalga || 'sine'; o.frequency.setValueAtTime(f, t); if (kay) o.frequency.exponentialRampToValueAtTime(kay, t + s); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .012); v.gain.exponentialRampToValueAtTime(.0008, t + s); o.connect(v); v.connect(hedef || efk); o.start(t); o.stop(t + s + .03); }
  function puf(t, s, g, f, tip, kay) { const o = ac.createBufferSource(), q = ac.createBiquadFilter(), v = ac.createGain(); o.buffer = gur; q.type = tip || 'lowpass'; q.frequency.setValueAtTime(f, t); if (kay) q.frequency.exponentialRampToValueAtTime(kay, t + s); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + s); o.connect(q); q.connect(v); v.connect(efk); o.start(t, Math.random()); o.stop(t + s + .03); }
  const E = {
    vur: t => { puf(t, .07, .18, 2200, 'bandpass'); nota(170 + Math.random() * 40, t, .06, .1, 'square'); }, kir: t => { puf(t, .2, .42, 900, 'lowpass', 160); nota(120, t, .14, .22, 'triangle', 0, 50); }, karKir: t => puf(t, .17, .32, 3200, 'highpass'), buzKir: t => { puf(t, .14, .22, 5000, 'highpass'); for (let i = 0; i < 3; i++) nota(1500 + Math.random() * 1500, t + i * .03, .12, .06); },
    tas: (t, k) => { const f = 520 * 2 ** (k / 12); nota(f, t, .22, .2, 'triangle'); nota(f * 1.5, t + .06, .28, .16); }, yeniTas: t => [0, 4, 7, 12].forEach((n, i) => nota(523 * 2 ** (n / 12), t + i * .08, .35, .18, 'triangle')),
    sat: t => { for (let i = 0; i < 7; i++) nota(1100 + i * 130 + Math.random() * 60, t + i * .045, .12, .1, 'square'); }, yuksel: t => { [0, 4, 7, 12, 16].forEach((n, i) => nota(392 * 2 ** (n / 12), t + i * .07, .4, .18, 'triangle')); puf(t, .3, .15, 4000, 'highpass'); },
    dugme: t => nota(620, t, .07, .12, 'triangle', 0, 820), hayir: t => nota(240, t, .16, .14, 'square', 0, 170), uyari: t => { nota(740, t, .12, .17, 'square'); nota(590, t + .14, .16, .17, 'square'); }, zarar: t => { nota(220, t, .22, .28, 'sawtooth', 0, 80); puf(t, .15, .3, 700); }, corba: t => { for (let i = 0; i < 4; i++) nota(260 + i * 60, t + i * .09, .1, .2, 'sine', 0, 180 + i * 60); }, kaydet: t => [0, 7, 12].forEach((n, i) => nota(330 * 2 ** (n / 12), t + i * .12, .6, .16)),
    dustu: t => { nota(500, t, .8, .25, 'triangle', 0, 70); puf(t + .6, .4, .5, 300); }, patla: t => { puf(t, .6, .9, 1200, 'lowpass', 60); nota(90, t, .5, .5, 'sine', 0, 32); }, yildirim: t => { puf(t, .08, .8, 6000, 'highpass'); puf(t + .04, 1.1, .7, 500, 'lowpass', 60); }, cig: t => puf(t, 2.4, .85, 220, 'lowpass', 90), sarsinti: t => { for (let i = 0; i < 5; i++) puf(t + i * .22, .25, .4, 130); }, eser: t => [0, 5, 9, 12, 17].forEach((n, i) => nota(440 * 2 ** (n / 12), t + i * .11, .7, .15)), kur: t => { for (let i = 0; i < 8; i++) { puf(t + i * .19, .06, .5, 900); nota(300, t + i * .19, .05, .15, 'square'); } }, ding: t => nota(1320, t, .9, .14), can: t => { for (const [f, g] of [[220, .4], [440, .24], [554, .14], [880, .1], [1318, .06]]) nota(f, t, 3.4, g); }, hat: t => nota(300, t, 1.6, .1, 'triangle', 0, 900), kap: t => nota(420, t, .06, .08, 'triangle', 0, 300), ruzgar: t => puf(t, 2, .4, 700, 'bandpass', 1400),
  };
  return {
    basla, cal(ad, k) { if (ac && acik && E[ad]) E[ad](ac.currentTime + .005, k); }, titret(n) { if (titre && navigator.vibrate) try { navigator.vibrate(n); } catch (e) { } },
    ayar(a, m, t) { acik = a; muzik = m; titre = t; if (ac) { ana.gain.value = a ? .8 : 0; muz.gain.value = m ? .5 : 0; } }, sus(s) { if (ac) s ? ac.suspend() : ac.resume(); },
    ping(uz) { if (ac && acik) { const g = Math.max(.02, .12 * (1 - uz / 18)); nota(1760, ac.currentTime, .5, g); nota(2637, ac.currentTime + .09, .6, g * .7); } },
    kare(bolge, esinti) { // her karede çağrılır: rüzgâr ve müziği sürdürür
      if (!ac || ac.state !== 'running') return; z = bolge; const b = B[z], t = ac.currentTime; ruzF.frequency.setTargetAtTime(b[4] * (1 + .25 * Math.sin(t * .6)), t, .4); ruzG.gain.setTargetAtTime(b[5] * (.6 + .4 * Math.sin(t * .37)) + (esinti ? .3 : 0), t, .35);
      if (!muzik || !acik) { sonra = t + .2; return; } if (sonra < t) sonra = t + .05;
      while (sonra < t + .25) { const h = K.hash(adim, z, 21), s = b[1][(h * b[1].length) | 0], f = b[0] * 2 ** (s / 12); if (h < .72) nota(f / (adim % 8 === 0 ? 2 : 1), sonra, b[2] * 3.2, .1, b[3], muz); if (adim % 8 === 0) { nota(b[0] / 2, sonra, b[2] * 8, .12, 'sine', muz); nota(b[0] / 2 * 2 ** (b[1][2 + (adim >> 3) % 3] / 12), sonra, b[2] * 8, .07, 'sine', muz); } adim++; sonra += b[2]; }
    },
  };
})();
