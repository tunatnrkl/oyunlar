# Döşenebilir taş dokuları: R yükseklik, G parlaklık, B renk karışımı
import numpy as np, os; from PIL import Image
C = os.environ['CIK']; N = 512; yy, xx = np.mgrid[0:N, 0:N] / N
def g2(f, s):
    r = np.random.default_rng(s); a = r.random((f, f)) * 6.283; gx, gy = np.cos(a), np.sin(a); X, Y = xx * f, yy * f; x0, y0 = X.astype(int) % f, Y.astype(int) % f; u, v = X % 1, Y % 1; w = lambda t: t * t * t * (t * (t * 6 - 15) + 10)
    d = lambda i, j: gx[(y0 + j) % f, (x0 + i) % f] * (u - i) + gy[(y0 + j) % f, (x0 + i) % f] * (v - j); U, V = w(u), w(v); return (d(0, 0) * (1 - U) + d(1, 0) * U) * (1 - V) + (d(0, 1) * (1 - U) + d(1, 1) * U) * V
def fbm(f, o, s, p=.5): return sum(g2(f * 2 ** i, s + i) * p ** i for i in range(o))
def sirt(f, o, s, p=.5): return sum((1 - 2 * np.abs(g2(f * 2 ** i, s + i))) * p ** i for i in range(o)) / 2
def voro(n, s, k=2):
    r = np.random.default_rng(s); P = r.random((n, 2)); d = []
    wx = xx + g2(8, s + 90) * .03; wy = yy + g2(8, s + 91) * .03
    for px, py in P: dx = np.abs(wx % 1 - px); dy = np.abs(wy % 1 - py); dx = np.minimum(dx, 1 - dx); dy = np.minimum(dy, 1 - dy); d.append(np.hypot(dx, dy))
    d = np.array(d); i = d.argsort(0); a = np.take_along_axis(d, i[:1], 0)[0]; b = np.take_along_axis(d, i[1:2], 0)[0]; return a * n ** .5, (b - a) * n ** .5, r.random(n)[i[0]]
nr = lambda a: (a - np.percentile(a, .5)) / (np.percentile(a, 99.5) - np.percentile(a, .5)); kl = lambda a: np.clip(a, 0, 1)
def yaz(ad, h, p, c): Image.fromarray((np.dstack([kl(nr(h)), kl(p), kl(nr(c))]) * 255).astype('uint8')).save(f'{C}/doku_{ad}.png')
a, b, c = voro(46, 3); cat = np.clip(b * 3.2, 0, 1) ** .6
h = cat * .55 + c * .25 + sirt(4, 6, 11) * .5 + fbm(16, 4, 30) * .35; yaz('kaya', h, .5 + fbm(6, 5, 5) * .7 + (cat - .8) * .4, fbm(3, 5, 77))
a, b, c = voro(150, 8); h = (1 - kl(a * 1.5)) ** .8 * .8 + fbm(4, 5, 21) * .7 + fbm(32, 3, 9) * .25; yaz('mercan', h, .45 + (1 - kl(a * 1.6)) * .3 + fbm(8, 4, 15) * .4, fbm(4, 4, 55) + c * .25)
a, b, c = voro(26, 14); h = fbm(3, 4, 8) * .6 + kl(b * 5) * .25 + (sirt(3, 4, 19) ** 3) * .9 + c * .2; yaz('buz', h, .55 + fbm(3, 5, 41) * .5 - (1 - kl(b * 7)) * .25, sirt(4, 4, 60))
a, b, c = voro(70, 21); h = kl(b * 4) ** .5 * .8 + c * .35 + fbm(24, 4, 7) * .4; yaz('bazalt', h, .45 + c * .15 + fbm(10, 4, 31) * .5, 1 - kl(b * 5))
h = fbm(4, 6, 71) * .9 + np.sin((yy * 9 + fbm(3, 4, 44) * .8) * 6.283) * .12 + fbm(48, 2, 6) * .3; yaz('kum', h, .5 + fbm(5, 6, 88) * .6, fbm(4, 5, 99))
h = fbm(4, 6, 200); yaz('gurultu', h, kl(nr(fbm(8, 5, 210))), sirt(3, 5, 220))
