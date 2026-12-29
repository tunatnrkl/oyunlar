// Kaydırma yönü: parmağın son hareketine bakar. Çizim ve kural bilmez, ayrı sınanır.
const Dokunma = {
  ESIK: 25, TITREME: 6,
  yeni(x, y) { return { x, y, x0: x, y0: y, yon: null, gez: 0 }; },
  oynat(d, x, y) { // yeni yönü döndürür (0 yukarı, 1 sağ, 2 aşağı, 3 sol)
    const dx = x - d.x, dy = y - d.y, ax = Math.abs(dx), ay = Math.abs(dy); d.gez = Math.max(d.gez, Math.abs(x - d.x0) + Math.abs(y - d.y0));
    if (d.yon !== null) { // aynı yöne sürüyorsa çapa parmağı izler; yandaki ufak kaymalar birikmez
      const ileri = d.yon === 0 ? -dy : d.yon === 2 ? dy : d.yon === 1 ? dx : -dx, yan = d.yon % 2 ? ay : ax;
      if (ileri > this.TITREME && ileri >= yan) { d.x = x; d.y = y; return d.yon; }
    }
    if (Math.max(ax, ay) < this.ESIK) return d.yon;
    d.yon = ax > ay ? (dx > 0 ? 1 : 3) : (dy < 0 ? 0 : 2); d.x = x; d.y = y; return d.yon;
  },
};
if (typeof module !== 'undefined') module.exports = Dokunma;
