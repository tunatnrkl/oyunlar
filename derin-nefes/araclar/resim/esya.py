from ortak import *
KAYA = lambda up=None: mat(hx('5c5a55'), hx('2c2b2a'), 5, .75, bump=.45, bs=9, up=up)
ALTIN = lambda: mat(hx('ffbe3d'), hx('c07d16'), 6, .22, 1, bump=.12, bs=18)
GUMUS = lambda: mat(hx('d9dee2'), hx('8f979e'), 6, .22, 1, bump=.12, bs=18)
BAKIR = lambda: mat(hx('d9783f'), hx('5fa08a'), 5, .32, 1, bump=.15, bs=16, oran=.68, sert=.12)
PIRINC = lambda: mat(hx('c9a24a'), hx('4f7f6c'), 5, .3, 1, bump=.12, oran=.7, sert=.15)
TAHTA = lambda a='6e4a2b', b='38220f': mat(hx(a), hx(b), 3, .65, tip='dalga', bump=.25, bs=26)
CAMR = lambda c, r=.05, e=0: mat(c, rough=r, trans=.82, ior=1.55, bump=.0, coat=.5, emit=e)
KOYU = lambda: mat((.015, .015, .017), rough=.45, bump=.1)
def sira(ad, f, ppm=230, r=.29, isik='su'):
    def g(): sahne(isik, 48); f(); cek(ad, -r, r, -r, r, ppm)
    g.__name__ = ad; GOREV.append(g)
def kaya_top(m, r=.2, s=3, yer=(0, 0, 0), sc=(1.1, .9, .85)): return boz(kure(yer, r, m, sc, n=5), r * .45, s / r * .25)
def kristal(m, n, R, L, tohum=1, tb=.05):
    random.seed(tohum)
    for i in range(n):
        a = random.uniform(-1.15, 1.15) if i else .05; b = random.uniform(-.7, .3); u = L * random.uniform(.55, 1) * (1 - abs(a) * .25); r = R * random.uniform(.6, 1.05)
        d = Vector((math.sin(a), b * .6, math.cos(a))).normalized(); pr = [(0, 0), (r * .85, 0), (r, u * .1), (r * .92, u * .72), (0, u)]
        o = torna(pr, m, 6, yer=tuple(Vector((0, 0, -tb * 2.2)) + d * .02), rot=d.to_track_quat('Z', 'Y').to_euler())
        for p in o.data.polygons: p.use_smooth = False
def cevher(m, n=11, t=3):
    random.seed(t); kaya_top(KAYA(), .2)
    for i in range(n):
        a = random.uniform(0, math.tau); r = random.uniform(.02, .17); boz(kure((math.cos(a) * r, -.135 - .03 * random.random() + r * .35, math.sin(a) * r * .85), random.uniform(.03, .06), m, (1, .8, .9), n=3), .025, 14, i)
def kabuk():
    m = mat(hx('f3d2b8'), hx('c9765a'), 7, .28, bump=.1, coat=.6, tip='dalga'); v = []; f = []; N = 60; K = 22
    for i in range(K):
        t = i / (K - 1)
        for k in range(N): a = (k / (N - 1) - .5) * 2.5; rr = t * .25 * (1 + .025 * math.cos(k * math.pi / 3)) * (1 - .1 * (abs(a) / 1.25) ** 3); v.append((math.sin(a) * rr, -.1 * math.sin(t * math.pi * .62) * (1 - (a / 1.4) ** 2 * .6) - .006 * t * math.cos(k * math.pi / 3), math.cos(a) * rr - .13))
    for i in range(K - 1):
        for k in range(N - 1): f.append((i * N + k, i * N + k + 1, (i + 1) * N + k + 1, (i + 1) * N + k))
    me = bpy.data.meshes.new('k'); me.from_pydata(v, [], f); o = koy(me, m); o.modifiers.new('s', 'SOLIDIFY').thickness = .012; kutu((0, -.01, -.13), (.13, .03, .05), m, pah=.015)
sira('kabuk', kabuk)
def inci():
    d = mat(hx('4b4a44'), hx('23272a'), 9, .7, bump=.5); ic = mat(hx('e6dfe8'), hx('a9b9c9'), 4, .2, coat=1, bump=.03)
    o = boz(kure((0, .02, -.12), .22, d, (1, .7, .32), n=5), .04, 6); kure((0, -.03, -.09), .19, ic, (1, .68, .2)); o = boz(kure((0, .13, .03), .22, d, (1, .28, .8), n=5), .03, 6); kure((0, .085, .02), .185, ic, (1, .2, .75)); kure((0, -.09, -.01), .075, mat(hx('fff4ea'), rough=.12, coat=1, sss=.3, bump=0))
sira('inci', inci)
sira('kehribar', lambda: (boz(kure((0, 0, 0), .2, mat(hx('ff9a1c'), hx('c04a04'), 4, .1, trans=.55, ior=1.5, coat=.8, bump=.05, emit=.12), (1.1, .8, .85), n=5), .06, 3), kure((.04, -.05, .02), .02, KOYU(), (1.6, 1, .8)), boru([(.0, -.06, .03), (.05, -.06, .05), (.08, -.06, .02)], .004, KOYU())))
def dal(m, p, yon, r, d, dal_n=2, aci=.55, uz=.13):
    if d == 0: kure(tuple(p), r * 1.05, m, n=2); return
    q = p + yon * uz * random.uniform(.8, 1.2); boru([tuple(p), tuple((p + q) / 2 + Vector((random.uniform(-.012, .012), 0, 0))), tuple(q)], r, m, r * .8)
    for i in range(dal_n if random.random() < .85 else 1): a = (i - (dal_n - 1) / 2) * aci * 2 + random.uniform(-.25, .25); y = Vector((yon.x * math.cos(a) - yon.z * math.sin(a), yon.y + random.uniform(-.3, .3), yon.x * math.sin(a) + yon.z * math.cos(a))).normalized(); dal(m, q, y, r * .8, d - 1, dal_n, aci, uz * .86)
sira('mercan', lambda: (random.seed(4), dal(mat(hx('e23a24'), hx('8f1410'), 12, .35, bump=.3, bs=40, coat=.5, sss=.15), Vector((0, 0, -.25)), Vector((0, 0, 1)), .03, 4), kaya_top(KAYA(), .09, yer=(0, 0, -.27))))
sira('bakir', lambda: cevher(BAKIR())); sira('gumus', lambda: cevher(GUMUS(), 12, 5)); sira('altin', lambda: cevher(ALTIN(), 12, 8))
def disli(m, R=.2, n=12, y=0, k=.06, yer=(0, 0, 0)):
    sil((yer[0], yer[1], yer[2]), R * .84, k, m, (math.pi / 2, 0, 0)); [kutu((yer[0] + math.cos(i / n * math.tau) * R * .92, yer[1], yer[2] + math.sin(i / n * math.tau) * R * .92), (R * .24, k, R * .24), m, (0, -i / n * math.tau, 0), pah=.008) for i in range(n)]; halka((yer[0], yer[1] - k * .5, yer[2]), R * .55, .014, m, (math.pi / 2, 0, 0)); sil((yer[0], yer[1] - k * .4, yer[2]), R * .2, k, KOYU(), (math.pi / 2, 0, 0))
sira('parca', lambda: (disli(PIRINC(), .2), boru([(-.2, .06, -.2), (-.05, .06, -.12), (.2, .07, .22)], .025, BAKIR()), kutu((.13, .02, -.17), (.2, .05, .07), mat(hx('7a4a30'), hx('38291f'), 9, .8, .5, bump=.4), (0, .5, 0))))
sira('ametist', lambda: (kristal(CAMR(hx('9a4fe0'), .06, .12), 9, .052, .36, 2), kaya_top(KAYA(), .13, yer=(0, .03, -.17), sc=(1.4, 1, .6))))
sira('aytasi', lambda: (boz(kure((0, 0, 0), .19, mat(hx('dfeaff'), hx('8fb4ea'), 3, .1, trans=.3, coat=1, bump=.02, emit=.9, ec=hx('8fc0ff'), sss=.4), (1, .75, 1.1), n=5), .035, 3), kaya_top(KAYA(), .12, yer=(0, .06, -.18), sc=(1.4, 1, .6))))
sira('akua', lambda: (kristal(CAMR(hx('6fe3ee'), .04, .15), 7, .06, .4, 7), kaya_top(KAYA(), .13, yer=(0, .03, -.17), sc=(1.4, 1, .6))))
def obs():
    o = boz(kure((0, 0, 0), .21, mat(hx('0b0a10'), hx('1d1626'), 3, .05, coat=1, bump=0), (1, .7, 1.05), n=2), .12, 4)
    for p in o.data.polygons: p.use_smooth = False
    boz(kure((.1, -.05, -.16), .08, mat(hx('ff4a12'), rough=.4, emit=2.2, bump=.3), (1.5, .6, .4), n=3), .03, 8)
sira('obsidyen', obs)
sira('yakut', lambda: (kristal(CAMR(hx('ff1f3d'), .04, .22), 7, .066, .32, 11), kaya_top(mat(hx('3a2420'), hx('171012'), 6, .8, bump=.4), .14, yer=(0, .03, -.16), sc=(1.4, 1, .6))))
sira('opal', lambda: (boz(kure((0, 0, 0), .19, mat(hx('ff9ed0'), hx('58ffd8'), 7, .08, coat=1, bump=.02, emit=.25, tip='voro', oran=.45, sert=.2), (1.15, .75, .9), n=5), .03, 4), boru([(-.24, .06, -.17), (0, .06, -.2), (.24, .06, -.16)], [.06, .035, .065], mat(hx('cfc3a6'), hx('86765a'), 8, .6, bump=.3))))
def elm():
    m = mat(hx('0a0d18'), rough=.02, trans=.25, ior=2.2, coat=1, bump=0, metal=.35); o = torna([(0, -.24), (.2, .03), (.2, .05), (.12, .13), (0, .13)], m, 9, rot=(.35, .2, .3))
    for p in o.data.polygons: p.use_smooth = False
    lamba((1, -2, 1), 120, .3, (.5, .7, 1)); lamba((-1, -2, -1), 60, .2, (1, .5, .9)); kaya_top(KAYA(), .12, yer=(0, .1, -.2), sc=(1.5, 1, .5))
sira('elmas', elm)
# ürünler
sira('tarak', lambda: (kutu((0, 0, .1), (.44, .04, .12), mat(hx('f2dccb'), hx('d59f93'), 5, .2, coat=1, bump=.02), pah=.03), [boru([(-.19 + i * .042, 0, .05), (-.19 + i * .042, 0, -.2)], .013, mat(hx('ecd2bd'), rough=.25, coat=1, bump=0), .007) for i in range(10)], [kure((-.12 + i * .08, -.03, .12), .022, mat(hx('d8402a'), rough=.3, coat=.6, bump=0)) for i in range(4)]))
sira('bilezik', lambda: (halka((0, 0, 0), .19, .03, BAKIR(), (1.1, 0, 0)), [kure((math.cos(a) * .19, math.sin(a) * .19 * math.cos(1.1), math.sin(a) * .19 * math.sin(1.1)), .038, mat(hx('df3a26'), rough=.28, coat=.7, bump=.05)) for a in (3.6, 4.2, 4.8, 5.4, 6.0)]))
def fener(m=None, e=6):
    m = m or PIRINC(); sil((0, 0, -.2), .13, .06, m); sil((0, 0, .13), .13, .05, m, r2=.07); sil((0, 0, .18), .05, .05, m); sil((0, 0, -.03), .1, .28, CAMR((1, .95, .85), .03)); kure((0, 0, -.06), .045, mat(hx('ffb347'), emit=e, bump=0), (1, 1, 1.6)); [boru([(math.cos(a) * .115, math.sin(a) * .115, -.18), (math.cos(a) * .115, math.sin(a) * .115, .11)], .008, m) for a in (.6, 2.2, 3.7, 5.2)]; boru([(-.1, 0, .13), (-.09, 0, .24), (.09, 0, .24), (.1, 0, .13)], .008, m)
sira('fener', fener)
def tas(yer, r, c, e=.1): o = torna([(0, -r), (r, r * .1), (r * .6, r * .5), (0, r * .5)], CAMR(c, .03, e), 8, yer=yer, rot=(1.3, 0, .3)); [setattr(p, 'use_smooth', False) for p in o.data.polygons]
sira('yuzuk', lambda: (halka((0, 0, -.05), .15, .026, GUMUS(), (math.pi / 2, 0, .5)), torna([(0, 0), (.05, .01), (.07, .06), (.05, .07)], GUMUS(), 20, yer=(0, 0, .09)), kure((0, -.01, .17), .07, mat(hx('ff9a1c'), rough=.06, trans=.4, coat=1, bump=0, emit=.15), (1, 1, .8))))
def kolye():
    g = ALTIN(); p = mat(hx('fff1e6'), rough=.15, coat=1, bump=0, sss=.2)
    for i in range(19): a = math.pi * (1.12 + i / 18 * .76) if False else -math.pi * .5 + (i / 18 - .5) * 4.6; kure((math.cos(a) * .2, 0, math.sin(a) * .2 + .04), .026 if i % 3 else .034, p if i % 3 else g)
    halka((0, -.02, -.2), .035, .008, g, (math.pi / 2, 0, 0)); kure((0, -.03, -.24), .036, p)
sira('kolye', kolye)
sira('ayna', lambda: (halka((0, 0, .07), .16, .028, GUMUS(), (math.pi / 2, 0, 0), (1, 1.12, 1)), sil((0, -.005, .07), .155, .02, mat(hx('a9c4d0'), rough=.03, metal=1, bump=0), (math.pi / 2, 0, 0)), boru([(0, 0, -.1), (0, 0, -.18), (0, 0, -.27)], [.02, .03, .022], GUMUS()), [kure((s * .11, -.01, -.08), .025, PIRINC()) for s in (-1, 1)]))
sira('muhur', lambda: (torna([(0, .25), (.07, .24), (.09, .18), (.045, .08), (.05, -.05), (.12, -.1), (.13, -.17), (0, -.17)], mat(hx('8e44d0'), hx('4a1a86'), 4, .1, trans=.25, coat=1, bump=0, emit=.08)), sil((0, 0, -.19), .14, .05, PIRINC())))
sira('kandil', lambda: (torna([(0, -.2), (.1, -.2), (.05, -.15), (.04, -.1), (.16, -.02), (.17, .04), (.12, .08), (0, .08)], BAKIR()), boru([(.12, 0, .02), (.22, 0, .04), (.27, 0, .1)], .035, BAKIR(), .022), halka((-.2, 0, .02), .06, .014, BAKIR(), (math.pi / 2, 0, 0)), kure((.27, 0, .16), .035, mat(hx('9fd0ff'), emit=7, bump=0), (1, 1, 1.9)), kure((0, 0, .1), .05, mat(hx('cfe2ff'), emit=1.2, bump=0))))
sira('kupe', lambda: [(halka((x, 0, .16), .05, .008, GUMUS(), (math.pi / 2, 0, 0)), torna([(0, .09), (.03, .06), (.012, .02), (0, .02)], GUMUS(), 16, yer=(x, 0, .02)), torna([(0, .06), (.03, .0), (.065, -.1), (.05, -.15), (0, -.17)], CAMR(hx('58dcec'), .03, .2), 8, yer=(x, 0, -.02))) for x in (-.11, .11)])
sira('bicak', lambda: (levha([(-.02, -.05), (.05, -.06), (.2, .1), (.26, .25), (.12, .18), (-.05, .03)], mat(hx('0c0b12'), rough=.04, coat=1, bump=0, metal=.2), 0, .03), boru([(0, 0, 0), (-.12, 0, -.12), (-.2, 0, -.2)], [.035, .04, .03], TAHTA()), halka((-.01, 0, -.01), .045, .014, ALTIN(), (0, math.pi / 4, 0))))
sira('bros', lambda: ([kure((math.cos(a) * .13, 0, math.sin(a) * .13), .06, ALTIN(), (1.5, .4, .7), (0, -a, 0)) for a in [i / 8 * math.tau for i in range(8)]], halka((0, -.03, 0), .1, .018, ALTIN(), (math.pi / 2, 0, 0)), kure((0, -.05, 0), .085, CAMR(hx('ff1f3d'), .03, .3), (1, .7, 1))))
sira('madalyon', lambda: (sil((0, 0, -.05), .17, .035, ALTIN(), (math.pi / 2, 0, 0), n=64), halka((0, -.02, -.05), .16, .018, ALTIN(), (math.pi / 2, 0, 0)), kure((0, -.03, -.05), .1, mat(hx('ff9ed0'), hx('58ffd8'), 9, .08, coat=1, bump=0, emit=.3, tip='voro', oran=.45, sert=.2), (1, .35, 1)), halka((0, 0, .15), .035, .01, ALTIN(), (0, math.pi / 2, 0)), boru([(-.2, .02, .28), (-.05, .02, .2), (0, .02, .17), (.05, .02, .2), (.2, .02, .28)], .008, ALTIN())))
sira('pusula', lambda: (sil((0, 0, -.02), .21, .06, PIRINC(), (math.pi / 2, 0, 0), n=64), sil((0, -.03, -.02), .175, .01, mat(hx('10151f'), rough=.3, bump=0), (math.pi / 2, 0, 0), n=64), halka((0, -.035, -.02), .185, .014, PIRINC(), (math.pi / 2, 0, 0)), levha([(-.03, -.02), (.0, .13), (.03, -.02)], mat(hx('7fd8ff'), emit=3, bump=0), -.045, .008), levha([(-.03, -.02), (.0, -.17), (.03, -.02)], mat(hx('d8dce0'), metal=1, rough=.2, bump=0), -.045, .008), halka((0, 0, .22), .035, .01, PIRINC(), (math.pi / 2, 0, 0))))
# malzemeler
CELIK = lambda: mat(hx('aab4bb'), hx('5f6b74'), 8, .28, 1, bump=.08)
sira('yay', lambda: boru([(math.cos(t * .5) * .12, math.sin(t * .5) * .12, -.23 + t * .0052) for t in range(90)], .02, CELIK()))
sira('conta', lambda: (halka((-.05, 0, .02), .14, .04, KOYU(), (1.0, .2, 0)), halka((.09, -.1, -.1), .09, .03, mat(hx('7a2016'), rough=.4, coat=.4, bump=.05), (1.1, -.2, 0))))
sira('recine', lambda: (sil((0, 0, -.04), .15, .32, CAMR((.95, .97, 1), .02)), sil((0, 0, -.08), .135, .22, mat(hx('ff8a12'), hx('b84800'), 4, .12, trans=.3, coat=1, bump=0, emit=.1)), sil((0, 0, .16), .11, .09, mat(hx('9a6b3f'), hx('5f3e20'), 9, .85, bump=.4))))
sira('boru', lambda: (boru([(-.2, 0, -.24), (-.2, 0, .02), (-.18, 0, .16), (0, 0, .19), (.22, 0, .19)], .05, BAKIR()), sil((-.2, 0, -.2), .068, .06, BAKIR()), sil((.19, 0, .19), .068, .06, BAKIR(), (0, math.pi / 2, 0)), boru([(.02, -.05, -.24), (.06, -.05, -.1), (.22, -.05, -.02)], .035, BAKIR())))
sira('kaucuk', lambda: (torna([(.06, -.14), (.2, -.14), (.21, 0), (.2, .14), (.06, .14)], KOYU(), rot=(1.1, .3, 0)), [halka((0, 0, 0), r, .005, mat((.05, .05, .055), rough=.5, bump=0), (1.1, .3, 0)) for r in (.1, .14, .18)]))
sira('deri', lambda: (sil((0, 0, .02), .1, .46, mat(hx('9a5a2c'), hx('5c3216'), 10, .5, bump=.35, bs=50, coat=.2), (0, math.pi / 2, .2)), levha([(-.23, -.2), (.22, -.22), (.23, .02), (-.22, .02)], mat(hx('a4622f'), hx('6a3a1a'), 10, .55, bump=.35, bs=50), -.09, .02, .01), halka((-.05, 0, .02), .105, .016, mat(hx('d8c08a'), rough=.7), (0, math.pi / 2, .2))))
sira('disli', lambda: (disli(CELIK(), .17, 12, yer=(-.06, 0, .05)), disli(PIRINC(), .11, 9, yer=(.14, -.03, -.12))))
sira('mercek', lambda: (halka((0, 0, 0), .19, .03, PIRINC(), (math.pi / 2, 0, .35)), kure((0, 0, 0), .185, CAMR((.85, .95, 1), .01), (1, .22, 1), (0, 0, .35))))
sira('celik', lambda: [kutu((-.02 + i * .025, -.02 * i, -.14 + i * .09), (.4, .24, .06), CELIK(), (0, 0, .25 - i * .1), .012) for i in range(4)])
sira('aku', lambda: (kutu((0, 0, -.03), (.36, .22, .32), mat(hx('1d2a33'), hx('0f161b'), 5, .4, bump=.1, coat=.4)), kutu((0, -.115, -.04), (.24, .01, .15), mat(hx('e0a52a'), hx('9c6c12'), 8, .5, bump=.1), pah=.005), [sil((s * .1, 0, .16), .03, .06, BAKIR()) for s in (-1, 1)], levha([(-.03, -.05), (.03, .0), (.005, .0), (.035, .06), (-.03, .0), (.0, .0)], KOYU(), -.125, .006)))
sira('titan', lambda: [kutu((x, y, z), (.36, .12, .1), mat(hx('c7ccd8'), hx('8f93ab'), 4, .2, 1, bump=.05), (0, r, 0), .02) for x, y, z, r in ((-.03, 0, -.13, 0), (.03, 0, -.02, .05), (0, 0, .1, -.35))])
sira('kece', lambda: (torna([(0, -.2), (.15, -.2), (.16, 0), (.15, .2), (0, .2)], mat(hx('8b8f8a'), hx('5f655f'), 20, .95, bump=.6, bs=60), rot=(0, 1.35, .3)), [halka((sg * .1, 0, sg * -.02), .16, .014, mat(hx('b5432a'), rough=.7), (0, 1.35, .3)) for sg in (-1, 1)]))
sira('tuz', lambda: (kristal(CAMR(hx('d8fff4'), .05, 1.6), 11, .035, .33, 21), kaya_top(mat(hx('e9f3ee'), hx('9fc0b6'), 6, .5, bump=.3, emit=.2), .14, yer=(0, .03, -.17), sc=(1.4, 1, .6))))
# aletler
sira('yedek', lambda: (torna([(0, -.24), (.08, -.24), (.11, -.18), (.11, .1), (.06, .17), (.035, .19), (.035, .23), (0, .23)], mat(hx('f0c22a'), hx('c08a12'), 5, .3, bump=.06, coat=.6)), halka((0, 0, .02), .112, .012, KOYU()), sil((0, -.0, .24), .05, .03, CELIK())))
sira('fisek', lambda: (sil((-.02, 0, -.06), .05, .34, mat(hx('d8321f'), hx('9a1a10'), 5, .45, bump=.08), (0, .35, 0)), sil((.045, 0, .12), .052, .05, CELIK(), (0, .35, 0)), kure((.09, 0, .22), .05, mat(hx('ff5a2a'), emit=9, bump=0), (1, 1, 1.5))))
sira('patlat', lambda: ([sil((x, y, -.03), .055, .34, mat(hx('b5301e'), hx('7c1c12'), 6, .5, bump=.12)) for x, y in ((-.06, 0), (.06, 0), (0, -.08))], [halka((0, -.03, z), .115, .012, KOYU(), sc=(1, .9, 1)) for z in (-.12, .06)], boru([(0, -.08, .14), (.03, -.08, .22), (.1, -.08, .24)], .009, mat(hx('d8c8a0'), rough=.8)), kure((.11, -.08, .245), .022, mat(hx('ffb040'), emit=9, bump=0))))
sira('sayfa', lambda: (sil((0, 0, -.03), .1, .34, CAMR(hx('a8dcb8'), .03), (0, .5, 0)), sil((.1, 0, .16), .04, .12, CAMR(hx('a8dcb8'), .03), (0, .5, 0)), sil((.14, 0, .23), .035, .05, mat(hx('9a6b3f'), rough=.8), (0, .5, 0)), sil((-.005, 0, -.04), .055, .24, mat(hx('f0dfb4'), hx('c0a368'), 6, .8, bump=.1, emit=.25), (0, .5, 0)), halka((-.005, 0, -.04), .057, .01, mat(hx('b02a1c'), rough=.5), (0, .5, 0))))
if __name__ == '__main__': calistir()
