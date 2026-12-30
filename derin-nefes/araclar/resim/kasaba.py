from ortak import *
TASD = lambda: mat(hx('b5a78e'), hx('7d705c'), 3, .85, bump=.35, bs=10)
SIVA = lambda c='e6d8bd', d='c2ae8c': mat(hx(c), hx(d), 2.2, .9, bump=.25, bs=16)
AH = lambda a='7a5230', b='4a2f1a': mat(hx(a), hx(b), 3.5, .68, bump=.3, bs=18, oran=.52, sert=.3)
KIR = lambda: mat(hx('c4623a'), hx('8a3c22'), 5, .8, bump=.3, bs=18)
DEM = lambda: mat(hx('3a3a3c'), hx('5a3f30'), 6, .5, .8, bump=.2)
PIR = lambda: mat(hx('d8a848'), hx('8a6a2a'), 5, .28, 1, bump=.08)
ISIK = lambda e=3: mat(hx('ffcf85'), emit=e, bump=0, rough=.3, ec=hx('ffb45a'))
BEZ = lambda a, b=None: mat(hx(a), hx(b or a), 12, .9, bump=.14, bs=40)
ICI = lambda e=.55: mat(hx('e09a4a'), hx('6a3412'), 1.6, .8, bump=.1, emit=e * .45, ec=hx('d07a2a'))
KOYU = lambda: mat((.012, .012, .014), rough=.6, bump=0)
def tasduvar(x0, x1, z0, z1, y=0, h=.26, m=None):     # taş taş örülmüş duvar
    M = [mat(hx(a), hx(b), 5, .88, bump=.5, bs=14) for a, b in (('b8aa90', '8d7f68'), ('a4977f', '7a6d59'), ('c6b89c', '9a8a70'), ('958a78', '6b6152'))]; kutu(((x0 + x1) / 2, y + .1, (z0 + z1) / 2), (x1 - x0, .12, z1 - z0), mat(hx('6a5f4f'), rough=.95), pah=0); z = z0; s = 0
    while z < z1 - .02:
        hh = min(h * random.uniform(.85, 1.15), z1 - z); x = x0 - (s % 2) * .2
        while x < x1: w = random.uniform(.32, .62); a, b = max(x, x0), min(x + w, x1); (b - a > .05) and kutu(((a + b) / 2, y - random.uniform(0, .025), z + hh / 2), (b - a - .018, .2, hh - .018), random.choice(M), pah=.028); x += w
        z += hh; s += 1
def kiremit(x0, x1, z0, z1, y0, y1, m=None):          # önden görünen eğimli kiremit çatı
    M = [mat(hx(a), hx(b), 5, .8, bump=.35, bs=20) for a, b in (('c4623a', '9a4428'), ('b5532f', '7f3820'), ('d07548', 'a05030'))]; n = int((x1 - x0) / .2); sr = 7
    for r in range(sr):
        t0 = r / sr; t1 = (r + 1.25) / sr
        for i in range(n): x = x0 + (i + .5) * (x1 - x0) / n; a = Vector((x, y0 + (y1 - y0) * t0, z0 + (z1 - z0) * t0)); b = Vector((x, y0 + (y1 - y0) * t1, z0 + (z1 - z0) * t1)); o = sil(tuple((a + b) / 2 + Vector((0, -.02 * (r % 2), .02))), .1, (b - a).length, random.choice(M), (b - a).to_track_quat('Z', 'Y').to_euler(), r2=.085, n=12, pah=0)
    kutu(((x0 + x1) / 2, (y0 + y1) / 2 + .05, (z0 + z1) / 2 - .06), (x1 - x0, ((y1 - y0) ** 2 + (z1 - z0) ** 2) ** .5, .06), AH(), (math.atan2(z1 - z0, y1 - y0), 0, 0), 0)
def pencere(x, z, w=.6, h=.8, y=-.1, e=2.5, kep='3f6a78'):
    t = AH('6a4a30', '3f2a1a'); kutu((x, y, z), (w, .06, h), ICI(), pah=0); [kutu((x + s * w / 2, y - .05, z), (.07, .1, h + .08), t) for s in (-1, 1)]; [kutu((x, y - .05, z + s * h / 2), (w + .14, .12, .07), t) for s in (-1, 1)]; kutu((x, y - .05, z), (.04, .05, h), t); kutu((x, y - .05, z), (w, .05, .04), t)
    if kep: [kutu((x + s * (w / 2 + .2), y - .05, z), (.3, .05, h + .05), mat(hx(kep), tuple(c * .6 for c in hx(kep)), 6, .7, bump=.3)) for s in (-1, 1)]; [kutu((x + s * (w / 2 + .2), y - .08, z + (k - 2.5) * h / 6), (.24, .02, .02), t, pah=0) for s in (-1, 1) for k in range(6)]
def kapi(x, w=.95, h=1.95, y=-.1, m=None, acik=False):
    t = AH('5a3a22', '35200f'); kutu((x, y + .02, h / 2), (w, .04, h), ICI() if acik else KOYU(), pah=0)
    if not acik: [kutu((x - w / 2 + (i + .5) * w / 5, y - .04, h / 2), (w / 5 - .012, .06, h), m or t) for i in range(5)]; [kutu((x, y - .085, h * k), (w * .92, .03, .07), DEM()) for k in (.2, .78)]; kure((x + w * .36, y - .12, h * .48), .04, PIR())
    [kutu((x + s * (w / 2 + .06), y - .06, h / 2), (.13, .16, h + .06), TASD(), pah=.02) for s in (-1, 1)]; kutu((x, y - .06, h + .1), (w + .34, .18, .18), TASD(), pah=.02)
def tente(x0, x1, z, d, a, b, y=-.1):
    n = 9; [levha3([(x0 + (x1 - x0) * i / n, y, z), (x0 + (x1 - x0) * (i + 1) / n, y, z), (x0 + (x1 - x0) * (i + 1) / n, y - d, z - d * .5), (x0 + (x1 - x0) * i / n, y - d, z - d * .5)], BEZ(a if i % 2 else b)) for i in range(n)]; [levha3([(x0 + (x1 - x0) * i / n, y - d, z - d * .5), (x0 + (x1 - x0) * (i + 1) / n, y - d, z - d * .5), (x0 + (x1 - x0) * (i + .5) / n, y - d, z - d * .5 - .2)], BEZ(a if i % 2 else b)) for i in range(n)]
def levha3(v, m, k=.012): me = bpy.data.meshes.new('l'); me.from_pydata(v, [], [tuple(range(len(v)))]); o = koy(me, m, yumusak=False); o.modifiers.new('s', 'SOLIDIFY').thickness = k; return o
def fenerd(x, z, y=-.4, s=1): boru([(x, -.05, z + .25 * s), (x, y * .6, z + .32 * s), (x, y, z + .2 * s)], .02, DEM()); sil((x, y, z + .13 * s), .1 * s, .08 * s, DEM(), r2=.03); sil((x, y, z), .075 * s, .18 * s, ISIK(7)); sil((x, y, z - .11 * s), .09 * s, .04, DEM()); lamba((x, y - .15, z), 14, .1, (1, .7, .4), tur='POINT')
def sandik(x, z=0, s=.5, y=-.5, r=0): m = AH('8a6238', '573a1f'); kutu((x, y, z + s / 2), (s * .94, s * .94, s * .94), KOYU(), (0, 0, r), 0); [kutu((x, y, z + s * (k + .5) / 4), (s, s, s / 4 - .015), m, (0, 0, r), .01) for k in range(4)]
def fici(x, z=0, s=1, y=-.45): torna([(0, 0), (.22 * s, 0), (.28 * s, .33 * s), (.22 * s, .66 * s), (0, .66 * s)], AH('7a5230', '4a2f1a'), yer=(x, y, z)); [halka((x, y, z + k * s), r * s, .014, DEM()) for k, r in ((.14, .255), (.52, .258))]
def ip(x, z, r=.16, y=-.3): [halka((x, y, z + i * .035), r, .022, mat(hx('c9ad78'), hx('8f7748'), 30, .95, bump=.5)) for i in range(4)]
def bina(ad, f, x0, x1, z1, ppm=95, z0=-.12):
    def g(): sahne('gun', 40); random.seed(ad); f(); cek(ad, x0, x1, z0, z1, ppm, egim=7)
    g.__name__ = ad; GOREV.append(g)
def hava():
    tasduvar(-1.9, 1.2, 0, 2.1); kiremit(-2.1, 1.4, 2.0, 2.9, -.5, .7); kapi(-1.2, .8, 1.75); m = PIR(); sil((.35, -.75, .95), .5, 1.5, mat(hx('b9793a'), hx('6f8a70'), 4, .3, 1, bump=.1, oran=.7), pah=.04); kure((.35, -.75, 1.7), .5, mat(hx('b9793a'), hx('6f8a70'), 4, .3, 1, bump=.1, oran=.7), (1, 1, .45)); [halka((.35, -.75, z), .505, .025, m) for z in (.3, .95, 1.6)]
    sil((.35, -1.28, 1.2), .17, .06, m, (math.pi / 2, 0, 0)); sil((.35, -1.32, 1.2), .14, .02, mat(hx('f2ead6'), rough=.3, bump=0), (math.pi / 2, 0, 0)); boru([(.35, -1.34, 1.2), (.38, -1.34, 1.25), (.43, -1.34, 1.29)], .01, mat(hx('c02a1a'), bump=0)); boru([(.8, -.8, .4), (1.2, -.9, .35), (1.45, -.8, .9), (1.6, -.7, 1.3)], .045, KOYU()); [sil((1.45 + i * .26, -.7, .38), .1, .72, mat(hx(c), rough=.35, coat=.5, bump=.05)) for i, c in enumerate(('d8b02a', '2f7a9a', 'c95f2a'))]; fenerd(-1.95, 1.8); ip(-.45, .0, .2, -.7)
bina('hava', hava, -2.4, 2.2, 3.1)
def kayit():
    M = SIVA('efe6d4', 'cbbd9f'); torna([(.95, 0), (.9, .3), (.72, 3.6), (.66, 5.2), (.85, 5.3), (.85, 5.45), (0, 5.45)], M, 48, yer=(.3, .2, 0)); K = mat(hx('b03a26'), hx('8a2a1c'), 4, .7, bump=.2); [torna([(.905 - z * .05, z), (.905 - (z + .75) * .05, z + .75)], K, 48, yer=(.3, .19, 0), sc=(1.012, 1.012, 1)) for z in (.9, 2.6, 4.2)]
    sil((.3, .2, 5.8), .5, .7, mat(hx('ffd890'), rough=.05, emit=.9, bump=0)); [boru([(.3 + math.cos(a) * .53, .2 + math.sin(a) * .53, 5.45), (.3 + math.cos(a) * .53, .2 + math.sin(a) * .53, 6.15)], .022, DEM()) for a in [i * .785 for i in range(8)]]; sil((.3, .2, 6.35), .66, .45, DEM(), r2=.05); kure((.3, .2, 6.62), .07, PIR()); halka((.3, .2, 5.75), .82, .018, DEM()); [boru([(.3 + math.cos(a) * .82, .2 + math.sin(a) * .82, 5.42), (.3 + math.cos(a) * .82, .2 + math.sin(a) * .82, 5.75)], .014, DEM()) for a in [i * .5 for i in range(13)]]; kapi(.3, .6, 1.4, -.72); [kutu((.3, -.6, z), (.2, .1, .34), ISIK(3)) for z in (2.3, 3.7)]
    t = AH(); [kutu((x, -1.0, 1.0), (.14, .14, 2.0), t) for x in (-1.75, -.85)]; kutu((-1.3, -1, 2.0), (1.3, .18, .16), t); torna([(.03, .52), (.12, .5), (.18, .35), (.22, .12), (.31, 0), (.27, 0), (.2, .1)], PIR(), 40, yer=(-1.3, -1, 1.36)); boru([(-1.3, -1, 1.4), (-1.3, -1, 1.2), (-1.28, -1, .9)], .014, mat(hx('c9ad78'), rough=.9)); kure((-1.3, -1, 1.32), .05, DEM())
bina('kayit', kayit, -2.1, 1.6, 6.9)
def alim():
    tasduvar(-2.1, 2.1, 0, 2.5); kiremit(-2.35, 2.35, 2.4, 3.5, -.5, .8); kutu((.2, -.1, 1.45), (2.3, .06, 1.1), ICI(), pah=0); tente(-1.1, 1.5, 2.25, .9, 'c23a2a', 'efe3c8'); kutu((.2, -.6, .95), (2.7, .75, .09), AH()); kutu((.2, -.35, .45), (2.6, .5, .9), AH('6a4a2b', '3f2a17')); kapi(-1.55, .75, 1.85)
    m = PIR(); boru([(.7, -.7, 1.0), (.7, -.7, 1.3), (.7, -.7, 1.65)], .025, m); boru([(.25, -.7, 1.62), (.7, -.7, 1.66), (1.15, -.7, 1.56)], .018, m); [(torna([(0, 0), (.16, .02), (.19, .07)], m, 30, yer=(x, -.7, z)), [boru([(x + s * .17, -.7, z + .07), (x + s * .08, -.7, z + .25), (x, -.7, z + .42)], .006, m) for s in (-1, 1)]) for x, z in ((.25, 1.2), (1.15, 1.13))]; sandik(-.65, 1.0, .34, -.6); [kure((-.65 + random.uniform(-.13, .13), -.6 + random.uniform(-.1, .1), 1.36), .06, mat(hx(c), rough=.3, coat=.5, bump=.1), n=3) for c in ('f0d0b8', 'e04a30', 'ffa030', 'd8d0f0', 'c9a24a')]; sandik(1.75, 0, .55, -.75, .2); fici(2.2, 0, 1, -.6); fenerd(-2.05, 2.0)
bina('alim', alim, -2.6, 2.65, 3.75)
def donanim():
    [kutu((0, .05, .13 + i * .25), (4.2, .16, .24), mat(hx('4a7a86'), hx('33565f'), 5, .75, bump=.3, tip='dalga'), pah=.012) for i in range(12)]; kiremit(-2.35, 2.35, 2.9, 3.9, -.45, .8); [kutu((x, -.06, 1.5), (.16, .1, 3.0), AH('e6dcc6', 'b8aa8c')) for x in (-2.1, 2.1)]; kapi(-1.35, .85, 1.95, acik=False); pencere(.65, 1.45, 1.8, 1.25, kep=None, e=2.2)
    k = mat(hx('b9793a'), hx('5a8a78'), 4, .3, 1, bump=.1, oran=.66); kure((.3, -.25, 1.3), .26, k); halka((.3, -.25, 1.07), .22, .04, k); sil((.3, -.5, 1.32), .11, .05, KOYU(), (math.pi / 2, 0, 0)); [levha([(x, .9), (x + .12, .9), (x + .2, 1.55), (x + .06, 1.62), (x - .08, 1.55)], mat(hx(c), rough=.4, coat=.4, bump=.05), -.3, .03) for x, c in ((.95, 'd8a02a'), (1.2, '2a6a8a'))]
    kutu((.2, -.35, 2.45), (1.9, .06, .42), AH('6a4a2b', '3f2a17')); kure((-.5, -.42, 2.45), .13, k); disli = sil((.2, -.4, 2.45), .13, .05, PIR(), (math.pi / 2, 0, 0)); [kutu((.2 + math.cos(a) * .15, -.4, 2.45 + math.sin(a) * .15), (.05, .05, .05), PIR(), (0, -a, 0)) for a in [i * .785 for i in range(8)]]; sil((.85, -.42, 2.45), .06, .34, mat(hx('c95f2a'), rough=.3, coat=.5), (0, math.pi / 2, 0)); fici(1.9, 0, .9, -.6); ip(1.35, 0, .2, -.7); fenerd(-2.0, 2.1); fenerd(-.72, 2.1)
bina('donanim', donanim, -2.6, 2.6, 4.15)
def atolye():
    tasduvar(-2.2, 2.2, 0, 2.7, h=.32); kiremit(-2.45, 2.45, 2.6, 3.7, -.5, .8); tasduvar(1.1, 1.75, 2.9, 4.6, -.1, .2); kutu((1.42, -.05, 4.65), (.85, .5, .12), TASD()); kutu((.35, -.1, 1.1), (2.0, .06, 2.1), ICI(), pah=0); [kutu((.35 + s * 1.35, -.45, 1.1), (.75, .08, 2.15), AH('6a4426', '3a2412'), (0, 0, s * .6)) for s in (-1, 1)]; kutu((.35, -.12, 2.28), (2.4, .3, .28), AH())
    kutu((.35, -.5, .35), (.5, .4, .5), AH('5a3f28', '35220f')); torna([(0, 0), (.2, 0), (.12, .1), (.12, .2), (.26, .28), (.26, .36), (0, .36)], DEM(), 4, yer=(.35, -.5, .6), rot=(0, 0, .785)); kutu((.62, -.5, .92), (.3, .14, .08), DEM()); kure((.05, .0, 1.0), .3, mat(hx('ff7a1a'), emit=2.2, bump=0), (1, .2, .7)); lamba((.05, -.6, 1), 50, .4, (1, .5, .2), tur='POINT'); pencere(-1.65, 1.6, .5, .7, kep=None); sandik(-1.75, 0, .5, -.6, .2); [boru([(-1.2 + i * .1, -.3, 0), (-1.25 + i * .12, -.25, .7), (-1.25 + i * .13, -.2, 1.35)], .022, AH('8a6a42', '5a4228')) for i in range(3)]; fenerd(2.0, 2.0)
bina('atolye', atolye, -2.7, 2.7, 4.85)
def koyyeri():
    t = AH('8a6a42', '4a3520'); [boru([(x, y, 0), (x + .03, y, 1.3), (x, y, 2.5)], .09, t) for x in (-1.9, 1.9) for y in (-.6, .5)]; s = mat(hx('c2a462'), hx('7d6433'), 14, .95, bump=.8, bs=40)
    for r in range(6): z = 2.35 + r * .23; w = 2.4 - r * .34; [boru([(x, -.75 + r * .12, z + .3), (x + random.uniform(-.05, .05), -.82 + r * .12, z + .1), (x + random.uniform(-.08, .08), -.9 + r * .12, z - .18)], .04, s, .015, res=2) for x in [(-w + i * .075) for i in range(int(2 * w / .075))]]
    [levha3([(x, .4, 2.3), (x + .75, .4, 2.3), (x + .75, .38, .5), (x, .38, .5)], BEZ(a, b)) for x, a, b in ((-1.75, 'b5432a', '8a2f1c'), (-.9, 'd8a83a', 'b08020'), (0, '2f6a72', '1f4a52'), (.9, 'c8b8a0', '9a8a70'))]; [kutu((x + .37, .3, 1.2 + k * .35), (.5, .02, .05), BEZ('f0e4c8'), (0, .785 * (k % 2), 0)) for x in (-1.75, -.9, 0, .9) for k in range(3)]
    kutu((0, -.5, .5), (3.0, .7, .1), t); [kutu((x, -.5, .25), (.12, .5, .5), t) for x in (-1.3, 1.3)]; [torna([(0, 0), (r * .7, 0), (r, h * .5), (r * .6, h * .85), (r * .75, h)], mat(hx(c), hx(d), 7, .7, bump=.2), 36, yer=(x, -.5, .55)) for x, r, h, c, d in ((-1.1, .2, .42, 'b5653a', '8a4526'), (-.6, .15, .3, '3f6a72', '274a50'), (1.05, .22, .36, 'c9a26a', '9a7540'))]; sil((.2, -.5, .62), .28, .16, mat(hx('b08a4a'), hx('6f5226'), 30, .9, bump=.8), pah=.02); [kure((.2 + random.uniform(-.18, .18), -.5 + random.uniform(-.15, .15), .74), .07, mat(hx(c), rough=.4, bump=.1), n=3) for c in ('ff9a2a', 'c8d040', 'd83a2a', 'e8c070', 'ff8a3a')]; fenerd(-1.9, 1.9, -.9); fenerd(1.9, 1.9, -.9)
bina('koy', koyyeri, -2.65, 2.65, 4.0)
def market():
    [kutu((0, .05, z), (4.0, .16, .5), SIVA('d9b98a', 'b8925f'), pah=0) for z in (.25, .75, 1.25, 1.75, 2.25, 2.65)]; kiremit(-2.25, 2.25, 2.8, 3.7, -.45, .8); kutu((-.55, -.08, 1.45), (2.2, .06, 1.2), ICI(), pah=0); [kutu((-.55, -.25, z), (2.3, .3, .05), AH()) for z in (.95, 1.45, 1.95)]
    for z in (.98, 1.48): [(sil((x, -.28, z + .15), .07, .28, mat(hx(c), rough=.25, coat=.6, bump=.03)), sil((x, -.28, z + .32), .03, .07, DEM())) for x, c in [(-1.5 + i * .27 + random.uniform(-.03, .03), random.choice(('d8b02a', 'c0321f', '2f7a5a', '2f6a9a', 'e0d8c8', 'b5301e'))) for i in range(8)]]
    kapi(1.2, .85, 1.95); tente(-1.75, .65, 2.45, .75, '2f6a5a', 'e8dcc0'); sandik(-1.5, 0, .5, -.7); sandik(-.95, 0, .45, -.75, .2); sandik(-1.3, .5, .4, -.7, .1); fici(1.95, 0, 1, -.6); fici(-.25, 0, .85, -.7); fenerd(1.85, 2.1)
bina('market', market, -2.5, 2.5, 3.95)
def muze():
    T = lambda: mat(hx('ddd2ba'), hx('b3a688'), 3, .7, bump=.2); tasduvar(-2.3, 2.3, .3, 3.0, .3, .35); [kutu((0, -.5 - .16 * i, .25 - i * .1), (4.9 + i * .1, .6, .1), T()) for i in range(3)]; [(torna([(.22, .3), (.22, .4), (.17, .46), (.15, 2.7), (.2, 2.78), (.24, 2.9)], T(), 28, yer=(x, -.6, 0)), [boru([(x + math.sin(a) * .155, -.6 - math.cos(a) * .155, .5), (x + math.sin(a) * .15, -.6 - math.cos(a) * .15, 1.6), (x + math.sin(a) * .145, -.6 - math.cos(a) * .145, 2.68)], .012, KOYU() if False else T(), res=2) for a in (-1, -.6, -.2, .2, .6, 1)]) for x in (-2.0, -1.15, 1.15, 2.0)]; kutu((0, -.5, 3.02), (4.8, .8, .24), T()); levha3([(-2.45, -.85, 3.15), (2.45, -.85, 3.15), (0, -.85, 4.15)], T(), .4); kapi(0, 1.2, 2.1, .1, acik=True)
    k = mat(hx('efe6cc'), hx('b8a57a'), 6, .6, bump=.25); [boru([(s * .95, -.95, .3), (s * .85, -.98, 1.5), (s * .5, -1, 2.5), (0, -1, 2.85)], [.11, .1, .08, .05], k) for s in (-1, 1)]; halka((0, -.92, 3.5), .24, .05, k, (math.pi / 2, 0, 0)); halka((0, -.92, 3.5), .11, .04, k, (math.pi / 2, 0, 0)); fenerd(-1.55, 2.0, -.1); fenerd(1.55, 2.0, -.1)
bina('muze', muze, -2.75, 2.75, 4.35)
def arsa(): t = AH(); [kutu((x, -.1, .65), (.09, .09, 1.3), t) for x in (-.55, .55)]; [kutu((0, -.16, .85 + i * .24), (1.6, .05, .22), t, (0, random.uniform(-.02, .02), 0)) for i in range(2)]; [kutu((-1.4, -.2 - .1 * (i % 2), .06 + i * .1), (1.2, .22, .08), AH('a57a48', '6f4d28'), (0, 0, random.uniform(-.1, .1))) for i in range(5)]; ip(1.3, 0, .2); [kutu((1.15 + random.uniform(-.5, .5), -.4 + random.uniform(-.2, .2), .1), (.35, .25, .2), TASD(), (0, 0, random.random())) for _ in range(6)]
bina('arsa', arsa, -2.2, 2.0, 1.5)
bina('direk_l', lambda: (sil((0, 0, .1), .13, .25, DEM(), pah=.03), boru([(0, 0, .1), (0, 0, 1.5), (0, 0, 2.6)], .045, DEM()), boru([(0, 0, 2.55), (.1, 0, 2.85), (.32, 0, 2.8)], .025, DEM()), sil((.32, 0, 2.68), .12, .1, DEM(), r2=.03), sil((.32, 0, 2.52), .085, .22, ISIK(8)), sil((.32, 0, 2.4), .1, .04, DEM())), -.3, .6, 3)
def tekne():
    m = mat(hx('e9e2d2'), hx('c0b494'), 4, .6, bump=.2); mm = mat(hx('2f6a86'), hx('1f4658'), 4, .5, bump=.2, coat=.3); pr = [(-1.9, .32, .3, .45), (-1.4, .22, .42, .62), (-.4, .15, .48, .72), (.7, .18, .46, .62), (1.5, .32, .36, .32), (1.95, .5, .22, .06)]; v = []; f = []; n = 13
    for x, z, h, g in pr:
        for k in range(n): a = math.pi * (1 + k / (n - 1)); v.append((x, math.cos(a) * g, z + .25 + math.sin(a) * h))
    f = [(i * n + k, i * n + k + 1, (i + 1) * n + k + 1, (i + 1) * n + k) for i in range(len(pr) - 1) for k in range(n - 1)] + [tuple(range(n))]
    me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); o = koy(me, m); o.modifiers.new('s', 'SOLIDIFY').thickness = .05; boru([(-1.9, -.46, .58), (-.4, -.74, .42), (.7, -.64, .46), (1.95, -.06, .78)], .045, mm); boru([(-1.88, -.5, .36), (-.4, -.72, .2), (.7, -.6, .22), (1.8, -.12, .52)], .03, mm); kutu((-.7, 0, .75), (.9, .8, .75), m); kutu((-.7, 0, 1.17), (1.1, .95, .08), mm); kutu((-.7, -.41, .85), (.55, .02, .3), mat(hx('ffd898'), emit=1.5, bump=0)); boru([(.5, 0, .4), (.5, 0, 1.4), (.5, 0, 2.5)], .04, AH()); boru([(.5, 0, 2.45), (1.2, 0, 1.6), (1.9, 0, .75)], .008, KOYU()); [halka((x, -.72, .32), .11, .04, mat(hx('d8502a'), rough=.6)) for x in (-.1, .35)]
bina('tekne', tekne, -2.1, 2.15, 2.6)
bina('rihtim', lambda: (tasduvar(-2, 2, -1.4, -.12, -.2, .42), kutu((0, .1, -.06), (4.0, .9, .12), TASD(), pah=.02), [kutu((-1.75 + i * .5, -.36, -.05), (.48, .2, .13), mat(hx('c9bda4'), hx('998c74'), 5, .8, bump=.4), pah=.03) for i in range(8)]), -2, 2, .02, 95, -1.4)
bina('baba', lambda: (torna([(.16, 0), (.12, .1), (.11, .35), (.19, .42), (.17, .52), (0, .55)], DEM(), 30), ip(0, .05, .17, 0)), -.3, .3, .65)
bina('ag', lambda: ([boru([(x, 0, 0), (x + .02, 0, .8), (x, 0, 1.6)], .04, AH()) for x in (-.9, .9)], boru([(-1, 0, 1.55), (0, 0, 1.5), (1, 0, 1.55)], .03, AH()), [boru([(x, -.05, 1.52), (x + .05, -.12, .9), (x + random.uniform(-.05, .1), -.1, .15 + abs(x) * .2)], .006, mat(hx('5f8a86'), rough=.9), res=1) for x in [-.85 + i * .07 for i in range(25)]], [boru([(-.85, -.09, 1.4 - i * .1), (0, -.13, 1.32 - i * .1), (.85, -.09, 1.4 - i * .1)], .006, mat(hx('5f8a86'), rough=.9), res=1) for i in range(12)], [kure((-.8 + i * .32, -.1, 1.5), .05, mat(hx('d8803a'), rough=.7), n=3) for i in range(6)]), -1.1, 1.1, 1.7)
def servi():
    boru([(0, 0, 0), (.02, 0, .4), (0, 0, .8)], .09, AH('6a5238', '3a2a1a')); m = [mat(hx(a), hx(b), 9, .85, bump=.8, bs=30) for a, b in (('3f5a2a', '1f3318'), ('4f6a30', '2a421c'), ('32491f', '182a12'))]
    for i in range(420): z = random.random() ** 1.15; a = random.random() * math.tau; r = (.46 * math.sin(math.pi * min(1, (.12 + z * .9))) ** .7) * random.uniform(.6, 1); kure((math.cos(a) * r, math.sin(a) * r, .45 + z * 3.5), random.uniform(.06, .13), random.choice(m), (.8, .8, 1.7), n=2)
bina('servi', servi, -.62, .62, 4.3, 80)
def zeytin():
    g = AH('7a6a52', '4a3d2c'); boru([(0, 0, 0), (.12, 0, .5), (-.05, 0, 1.0), (.1, 0, 1.5)], .15, g, .08); [boru([(-.02, 0, 1.0), (x * .5, 0, 1.5), (x, 0, 2.0)], .07, g, .02) for x in (-.7, .6)]; m = [mat(hx(a), hx(b), 9, .7, bump=.5) for a, b in (('8a9a62', '55683c'), ('72854c', '3f5230'), ('a0ac7a', '6a7a4a'))]
    for i in range(700): a = random.random() * math.tau; b = random.uniform(-.5, 1); r = random.uniform(.75, 1.05); c = random.choice(((-.55, 2.1, .62), (.5, 2.2, .66), (0, 2.6, .62))); kure((c[0] + math.cos(a) * math.sqrt(max(0, 1 - b * b)) * r * c[2], math.sin(a) * .5, c[1] + b * r * c[2] * .8), random.uniform(.03, .06), random.choice(m), (2.2, 1, .7), (0, random.uniform(-1, 1), 0), n=1)
bina('zeytin', zeytin, -1.35, 1.35, 3.3, 80)
# ---- insanlar: ayakta, hafif yandan. taban z=0, boy ~1.75
def insan(ad, ten='b98362', ust='3f5a6a', alt='3a3630', onluk=None, sac='1c1410', sapka=None, sakal=None, kadin=False, yasli=False, elde=None, sal=None):
    def g():
        sahne('gun', 56); random.seed(ad); T = mat(hx(ten), tuple(c * .72 for c in hx(ten)), 7, .5, sss=.22, bump=.08, bs=30); U = mat(hx(ust), tuple(c * .55 for c in hx(ust)), 8, .85, bump=.09, bs=16); A = mat(hx(alt), tuple(c * .55 for c in hx(alt)), 8, .85, bump=.08, bs=16); K = mat(hx(sac), tuple(c * .5 for c in hx(sac)), 30, .55, bump=.6, bs=50, tip='dalga'); C = mat(hx('4a2f1c'), hx('2a190e'), 8, .5, bump=.25, coat=.3); s = .9 if kadin else 1
        # bacak ya da etek
        if kadin: torna([(.0, .12), (.27, .12), (.24, .5), (.17, .86), (.15, .95)], A, 40, sc=(1, .8, 1)); [organik([kure((x, -.06, .06), .07, sc=(.9, 1.5, .8))], C, .015) for x in (-.09, .09)]
        else: [organik([kapsul((x * .8, 0, .88), (x, -.01, .48), .105, .08), kapsul((x, -.01, .48), (x * 1.05, .01, .1), .08, .062)], A, .016) for x in (-.1, .1)]; [organik([kapsul((x, .02, .2), (x, 0, .07), .075, .07), kure((x, -.08, .05), .07, sc=(.9, 1.6, .75))], C, .014) for x in (-.105, .105)]
        # gövde + kollar
        organik([kure((0, 0, .98), .17, sc=(1.05, .8, 1)), kure((0, 0, 1.2), .185 * s, sc=(1.1, .78, 1.1)), kure((0, 0, 1.36), .17 * s, sc=(1.25, .7, .6)), kapsul((0, 0, 1.4), (0, 0, 1.48), .075, .06)] + [x for y in (-1, 1) for x in (kure((y * .2 * s, 0, 1.365), .082), kapsul((y * .2 * s, 0, 1.36), (y * .275, .01, 1.13), .072, .06), kure((y * .275, .01, 1.13), .06))], U, .016, 7)
        for y in (-1, 1): e = (y * .3, -.14, 1.02); organik([kure((y * .275, .01, 1.13), .062), kapsul((y * .275, .01, 1.13), e, .058, .044)], U, .014); organik([kure((e[0], e[1] - .05, e[2] - .02), .046, sc=(.8, 1.2, 1)), kapsul((e[0], e[1] - .07, e[2] - .02), (e[0] - y * .02, e[1] - .12, e[2] - .05), .022, .016)], T, .01, 3)
        # baş
        h = 1.62; organik([kure((0, 0, h), .108, sc=(.92, 1, 1.12)), kure((0, -.035, h - .06), .075, sc=(.95, .95, .95)), kapsul((0, .01, h - .1), (0, .01, h - .18), .052, .058), kapsul((0, -.1, h + .02), (0, -.13, h - .028), .013, .02), kure((-.03, -.085, h - .012), .025), kure((.03, -.085, h - .012), .025), kure((.107, .01, h - .005), .024, sc=(.4, .8, 1.2)), kure((-.107, .01, h - .005), .024, sc=(.4, .8, 1.2))], T, .0075, 3)
        for x in (-.038, .038): kure((x, -.093, h + .022), .0165, mat(hx('f2ece2'), rough=.1, coat=1, bump=0), n=3); kure((x, -.107, h + .022), .0075, mat(hx('2a1a10'), rough=.05, bump=0), n=3); boru([(x - .022, -.103, h + .047), (x, -.113, h + .053), (x + .022, -.103, h + .046)], .0065, K); boru([(x - .02, -.099, h + .036), (x, -.112, h + .039), (x + .02, -.099, h + .034)], .006, T)
        boru([(-.026, -.105, h - .066), (0, -.116, h - .068), (.026, -.105, h - .066)], .0075, mat(hx('9a4a3c'), rough=.45, bump=0))
        if sakal: organik([kure((0, -.05, h - .1), .078, sc=(1, .8, .85 * sakal)), kure((-.07, -.02, h - .06), .04, sc=(.6, 1, 1.4)), kure((.07, -.02, h - .06), .04, sc=(.6, 1, 1.4)), boru([(-.045, -.1, h - .06), (0, -.122, h - .045), (.045, -.1, h - .06)], .014, K)], K, .009, 1)
        if sapka is None or kadin:
            organik([kure((0, .025, h + .035), .118, sc=(.95, .98, 1.0))] + ([kapsul((0, .09, h + .02), (0, .1, h - .2), .07, .045)] if kadin and not sapka else []), K, .011, 2)
        if sapka == 'bere': o = organik([kure((0, .015, h + .07), .125, sc=(1, 1, .75)), kure((0, .03, h + .13), .07)], BEZ('2f4a5a' if ad != 'k_kayit' else '9a2f22'), .012); halka((0, .01, h + .055), .112, .02, BEZ('2f4a5a' if ad != 'k_kayit' else '9a2f22'), (-.12, 0, 0))
        if sapka == 'kasket': organik([kure((0, .02, h + .085), .13, sc=(1.02, 1.08, .5))], BEZ('5a5040', '3f3628'), .012); kure((0, -.1, h + .062), .085, BEZ('5a5040', '3f3628'), (1, .8, .14))
        if sapka == 'hasir': torna([(0, .13), (.07, .125), (.1, .08), (.11, .02), (.24, -.01), (.24, .0), (.11, .035)], mat(hx('d8b970'), hx('a8863f'), 30, .9, bump=.6, tip='dalga'), 40, yer=(0, 0, h + .06), rot=(-.08, 0, 0))
        if sapka == 'yazma': organik([kure((0, .015, h + .03), .13, sc=(.98, .98, 1.02)), kapsul((0, .1, h), (0, .1, h - .16), .06, .1)], BEZ('c8452f', 'e8b04a'), .012, 3) if False else (organik([kure((0, .035, h + .035), .124, sc=(1, .95, 1.03)), kure((0, .05, h - .1), .11, sc=(1.05, .8, .9))], BEZ('b8402c', '8a2c1c'), .011, 3))
        if onluk: levha3([(-.14, -.17, 1.32), (.14, -.17, 1.32), (.19, -.2, 1.0), (.2, -.19, .55), (-.2, -.19, .55), (-.19, -.2, 1.0)], BEZ(onluk)); boru([(-.2, -.1, 1.02), (0, -.2, 1.0), (.2, -.1, 1.02)], .013, C)
        else: halka((0, 0, .96), .165, .02, C, sc=(1.08, .82, 1)); kutu((0, -.15, .96), (.05, .02, .045), PIR(), pah=.005)
        if sal: organik([boru([(-.2, -.02, 1.42), (-.1, -.14, 1.36), (.08, -.15, 1.33), (.2, 0, 1.42)], .05, None), boru([(-.19, .04, 1.42), (0, .12, 1.44), (.19, .04, 1.42)], .05, None)], BEZ(sal), .014, 3)
        if yasli: pass
        if elde: elde()
        cek(ad, -.48, .48, -.03, 1.9, 150, egim=4)
    g.__name__ = ad; GOREV.append(g)
insan('k_hava', 'a86f4c', '7a3f2a', '3a3f46', '6a5a42', sapka='kasket', sakal=.9)
insan('k_kayit', 'c9977a', '2f3f52', '2c2a28', None, 'cfcac0', 'bere', 1.35, elde=lambda: boru([(.32, -.2, 0), (.32, -.2, .6), (.32, -.18, 1.12)], .018, AH()))
insan('k_alim', 'b98362', 'e4d8bc', '4a4038', '7a2f24', '2a1c14', None, .8)
insan('k_donanim', 'c08a66', '2f5a68', '3a3028', '4a3a28', '5a2f18', None, None, True, elde=lambda: (boru([(.3, -.2, .9), (.31, -.21, 1.05), (.33, -.22, 1.28)], .016, DEM()), halka((.335, -.22, 1.32), .04, .014, DEM(), (math.pi / 2, 0, 0))))
insan('k_atolye', '8f5c3f', '4a4a48', '2f2c2a', '5f3f22', '120d0a', None, 1.1, elde=lambda: (boru([(-.3, -.2, .8), (-.31, -.2, 1.0), (-.32, -.21, 1.2)], .017, AH()), kutu((-.32, -.21, 1.23), (.17, .07, .08), DEM())))
insan('k_koy', 'a8704e', '8a5a2a', '6a2f3a', None, '2a1a12', 'yazma', None, True, sal='d8a83a', elde=lambda: sil((0, -.27, 1.02), .17, .14, mat(hx('b08a4a'), hx('6f5226'), 30, .9, bump=.8), pah=.02))
insan('k_market', 'c9977a', 'b5a07a', '3f4a3a', 'd8ccb0', '3a2a1c', 'hasir', .7)
insan('k_muze', 'd0a084', '3a3444', '2a2830', None, 'b0aaa2', None, None, True, sal='4a6a6a')
insan('k_beko', 'a86f4c', 'c0a050', '3a4a5a', None, '14100c', None, 1.2); insan('k_duru', 'c9977a', 'e0e4e0', '3f6a72', None, '4a2a18', None, None, True); insan('k_sarp', '8f5c3f', '7a3a22', '2f2f32', '4f3a28', '1a1410', None, .7); insan('k_yaman', 'b98362', '4a5a3a', '3a342c', None, '6a4a2a', 'bere', 1.0); insan('k_ilgin', 'c08a66', '4a3a6a', '35506a', None, '7a2f18', None, None, True, sal='c8b890')
if __name__ == '__main__': calistir()
