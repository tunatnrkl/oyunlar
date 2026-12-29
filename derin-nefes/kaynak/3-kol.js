// Görünmez kol: parmak nereye konursa merkez orası olur. Titremeyi süzer, sert savurmayı sınırlar.
class Kol {
  constructor() { this.bas = false; this.x = this.y = this.m = 0; }
  indir(px, py) { this.bas = true; this.ox = this.hx = this.sx = px; this.oy = this.hy = this.sy = py; this.x = this.y = this.m = 0; this.son = 0; }
  oynat(px, py) { if (this.bas) { this.hx = px; this.hy = py; } }
  kaldir() { this.bas = false; this.x = this.y = this.m = 0; }
  adim(dt) {
    if (!this.bas) return this;
    // parmağın süzülmüş yeri; hızlı hareket az, titreme çok süzülür. Bir anda en çok 1600 px/sn izlenir.
    let dx = this.hx - this.sx, dy = this.hy - this.sy, d = Math.hypot(dx, dy);
    let k = 1 - Math.exp(-dt / (.012 + .055 / (1 + d * .12))); if (d * k > 1600 * dt) k = 1600 * dt / d;
    this.sx += dx * k; this.sy += dy * k;
    let vx = this.sx - this.ox, vy = this.sy - this.oy, l = Math.hypot(vx, vy);
    const EN = 62, OLU = 7;
    if (l > EN) { this.ox = this.sx - vx / l * EN; this.oy = this.sy - vy / l * EN; l = EN; }   // merkez parmağın peşinden gelir
    if (l < OLU) { this.m = 0; return this; }
    const n = Math.hypot(vx, vy); this.x = vx / n; this.y = vy / n; const u = (l - OLU) / (EN - OLU); this.m = .18 + .82 * u * (2 - u);
    return this;
  }
}
