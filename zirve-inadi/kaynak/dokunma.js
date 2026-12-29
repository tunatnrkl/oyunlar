// Joystick: parmağın dokunduğu yer merkezdir. Çizim ve kural bilmez, ayrı sınanır.
const Dokunma = {
  OLU: 11, YARICAP: 50,
  yeni(x, y) { return { x, y, vx: 0, vy: 0, gez: 0, acik: false }; },
  oynat(d, x, y) { // {vx, vy}: -1..1, vy yukarı artı. Parmak çok uzaklaşırsa merkez peşinden gelir
    let dx = x - d.x, dy = y - d.y, u = Math.hypot(dx, dy); d.gez = Math.max(d.gez, u);
    if (u > this.YARICAP * 1.5) { const f = (u - this.YARICAP * 1.5) / u; d.x += dx * f; d.y += dy * f; dx = x - d.x; dy = y - d.y; u = this.YARICAP * 1.5; }
    if (u < (d.acik ? this.OLU * .7 : this.OLU)) { d.vx = d.vy = 0; return d; }
    d.acik = true; const b = Math.min(1, u / this.YARICAP); d.vx = dx / u * b; d.vy = -dy / u * b; return d;
  },
};
if (typeof module !== 'undefined') module.exports = Dokunma;
