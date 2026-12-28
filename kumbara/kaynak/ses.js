/* Bütün sesler anında üretilir, dosya yok. */
const Ses = {
  acik: true, ac: null,
  uyan() {
    if (!this.ac) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      try { this.ac = new A(); } catch { return; }
      const c = this.ac, k = c.createDynamicsCompressor(); this.cikis = c.createGain(); this.cikis.gain.value = .5; this.cikis.connect(k); k.connect(c.destination);
      const b = this.gurultuVeri = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ac.state !== 'running') this.ac.resume().catch(() => {});
  },
  zarf(ses, sure, gec) {
    const g = this.ac.createGain(), t = this.ac.currentTime + gec;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(ses, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + sure);
    g.connect(this.cikis); return [g, t];
  },
  nota(f, sure, ses, tur = 'triangle', gec = 0, bitis = f) {
    if (!this.ac || !this.acik) return;
    const [g, t] = this.zarf(ses, sure, gec), o = this.ac.createOscillator();
    o.type = tur; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(bitis, t + sure); o.connect(g); o.start(t); o.stop(t + sure);
  },
  hisir(f1, f2, sure, ses, gec = 0, q = .8) {
    if (!this.ac || !this.acik) return;
    const [g, t] = this.zarf(ses, sure, gec), s = this.ac.createBufferSource(), b = this.ac.createBiquadFilter();
    s.buffer = this.gurultuVeri; s.loop = true; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f1, t); b.frequency.exponentialRampToValueAtTime(f2, t + sure);
    s.connect(b); b.connect(g); s.start(t, Math.random() * .5); s.stop(t + sure);
  },
  dizi: n => 262 * 2 ** ([0, 2, 4, 7, 9][n % 5] / 12 + Math.floor(n / 5)),
  tik() { this.nota(900, .03, .12, 'square'); },
  birak() { this.nota(520, .09, .25, 'triangle', 0, 260); },
  dustu(boy) { this.nota(150 - boy * 25, .16, .8, 'sine', 0, 45); this.hisir(3200, 900, .32, .28); },
  yapisti(oran) { this.nota(this.dizi(2 + Math.round(oran * 8)), .16, .22, 'triangle', .03); },
  kopru(kademe, seri, zincir) {
    const kok = seri + zincir - 2, say = 5 + kademe * 2;
    for (let i = 0; i < say; i++) this.nota(this.dizi(kok + i), .28, .26, i % 2 ? 'triangle' : 'square', .07 + i * .045);
    this.hisir(500, 6500, .5, .35, .06);
    this.nota(110 - kademe * 18, .35 + kademe * .28, .6 + kademe * .15, 'sine', .02, 28);
    if (kademe > 1) this.hisir(260, 60, .5 + kademe * .3, .8, .05, .5);
  },
  sikke(n) { this.nota(this.dizi(10 + n), .12, .2, 'square'); this.nota(this.dizi(13 + n), .4, .22, 'triangle', .07); },
  alarm() { this.nota(330, .16, .3, 'square'); this.nota(247, .24, .3, 'square', .17); },
  kalp() { this.nota(62, .13, .7, 'sine', 0, 40); this.nota(56, .13, .5, 'sine', .19, 36); },
  altin() { [0, 2, 4, 7].forEach((n, i) => this.nota(this.dizi(8 + n), .3, .16, 'sine', i * .05)); },
  kutla() { [0, 2, 3, 5, 7, 10].forEach((n, i) => this.nota(this.dizi(5 + n), .45, .3, 'triangle', i * .08)); },
  bitti() { [7, 5, 3, 0].forEach((n, i) => this.nota(this.dizi(n) / 2, .32, .35, 'triangle', i * .13)); }
};
const titre = d => { try { if (Ses.acik) navigator.vibrate?.(d); } catch {} };
