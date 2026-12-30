from ortak import *
KEMIK = lambda: mat(hx('e2d6b8'), hx('a08d66'), 6, .6, bump=.3, bs=18)
# ---- balıklar: +x baş yönü. h(t): 0 kuyruk → 1 burun
def balik(L, H, G, ust, orta, alt, serit=None, kuyruk='catal', sirt=.5, prof=None, goz=.035, purus=.32, isik=None, agiz=False, met=.0):
    n = 34; pr = []
    for i in range(n):
        t = i / (n - 1); h = (prof(t) if prof else (math.sin(math.pi * min(1, t ** .72)) ** .75 * .96 + .04) * (1 if t < .97 else .75)); pr.append((-L / 2 + t * L, 0, H / 2 * max(.05, h), G / 2 * max(.05, h * (.35 + .65 * min(1, t * 1.6)))))
    m = mat(orta, bump=.12, bs=60, rough=purus, coat=.7, metal=met); nt = m.node_tree; N = nt.nodes; K = nt.links; b = N.get('Principled BSDF')
    tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); K.new(tc.outputs['Object'], sp.inputs[0]); r = N.new('ShaderNodeValToRGB'); mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -H / 2; mr.inputs[2].default_value = H / 2; K.new(sp.outputs[2], mr.inputs[0]); K.new(mr.outputs[0], r.inputs[0])
    e = r.color_ramp.elements; e[0].position = .22; e[0].color = (*alt, 1); e[1].position = .8; e[1].color = (*ust, 1); q = e.new(.5); q.color = (*orta, 1); son = r.outputs[0]
    if serit:
        w = N.new('ShaderNodeTexWave' if serit[0] == 'dikey' else 'ShaderNodeTexNoise'); w.inputs['Scale'].default_value = serit[2]; K.new(tc.outputs['Object'], w.inputs['Vector'])
        if serit[0] == 'dikey': w.inputs['Distortion'].default_value = 1.5
        cr = N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = .5; cr.color_ramp.elements[1].position = .62; K.new(w.outputs[1] if serit[0] == 'dikey' and len(w.outputs) > 1 else w.outputs[0], cr.inputs[0]); mx = N.new('ShaderNodeMixRGB'); K.new(cr.outputs[0], mx.inputs[0]); K.new(son, mx.inputs[1]); mx.inputs[2].default_value = (*serit[1], 1); son = mx.outputs[0]
    K.new(son, b.inputs['Base Color']); govde(pr, m)
    y = mat(tuple(x * .8 for x in ust), tuple(x * .5 for x in orta), 9, .4, bump=.1, trans=.15, coat=.3); k = -L / 2
    if kuyruk == 'catal': levha([(k + .02 * L, 0), (k - .1 * L, H * .5), (k - .2 * L, H * .62), (k - .11 * L, 0), (k - .2 * L, -H * .55), (k - .1 * L, -H * .42)], y, 0, .012)
    elif kuyruk == 'yuvar': levha([(k + .03 * L, H * .08), (k - .1 * L, H * .32), (k - .18 * L, H * .2), (k - .2 * L, 0), (k - .18 * L, -H * .2), (k - .1 * L, -H * .32), (k + .03 * L, -H * .08)], y, 0, .012)
    elif kuyruk == 'kopek': levha([(k + .05 * L, H * .12), (k - .06 * L, H * .6), (k - .13 * L, H * 1.12), (k - .09 * L, H * .3), (k - .06 * L, 0), (k - .09 * L, -H * .55), (k - .02 * L, -H * .2), (k + .05 * L, -H * .1)], m, 0, .02)
    if sirt: levha([(L * .2, H * .36), (L * .05, H * (.42 + sirt * .7)), (-L * .02, H * (.4 + sirt * .62)), (-L * .08 if sirt > .6 else -L * .2, H * .36)], y if kuyruk != 'kopek' else m, 0, .014)
    levha([(-L * .1, -H * .3), (-L * .2, -H * .6), (-L * .24, -H * .55), (-L * .22, -H * .22)], y if kuyruk != 'kopek' else m, 0, .012)
    levha([(L * .16, -H * .12), (L * .0, -H * .45), (-L * .05, -H * .38), (L * .06, -H * .02)], y if kuyruk != 'kopek' else m, -G * .5, .014)
    x = L * .36; goz *= .62; kure((x, -G * .36, H * .1), goz, mat(hx('6f6236') if not isik else isik, rough=.08, coat=1, bump=0, emit=0 if not isik else 1.6), (1, .5, 1), n=3); kure((x + goz * .05, -G * .36 - goz * .36, H * .1), goz * .74, mat((.004, .004, .005), rough=.03, coat=1, bump=0), (1, .4, 1), n=3)
    if agiz: boru([(L * .49, -G * .1, -H * .06), (L * .42, -G * .33, -H * .16), (L * .34, -G * .42, -H * .14)], .009, mat((.05, .02, .02), bump=0))
    return m
def b(ad, L, H, ppm, *a, **k):
    def g(): sahne(orn=40); balik(L, H, *a, **k); cek(ad, -L * .74, L * .56, -max(H * .95, .1), max(H * 1.1, .1), ppm)
    g.__name__ = ad; GOREV.append(g)
b('sardalya', .5, .13, 300, .07, hx('2c5a70'), hx('b9cbd0'), hx('e9f0f0'), met=.55, purus=.2, sirt=.2)
b('sari', .42, .24, 320, .08, hx('e8a21a'), hx('ffd23c'), hx('fff0a8'), ('dikey', hx('1a1c22'), 2.4), 'yuvar', .4)
b('lapina', .55, .2, 280, .1, hx('2f7a4a'), hx('4fae7a'), hx('c9e6b0'), ('leke', hx('d9643a'), 9), 'yuvar', .3)
b('mavi', .4, .23, 320, .07, hx('123f9c'), hx('2f7fe0'), hx('f0c93a'), None, 'yuvar', .4)
b('orfoz', 1.1, .44, 170, .3, hx('4c3a28'), hx('7d6244'), hx('c2a988'), ('leke', hx('2a1f16'), 6), 'yuvar', .3, goz=.045, agiz=True)
b('palamut', .9, .22, 190, .14, hx('16323f'), hx('8fa7ae'), hx('eef3f2'), ('dikey', hx('1b2c36'), 1.8), met=.6, purus=.18, sirt=.35)
b('magara', .45, .13, 300, .07, hx('d9b8a8'), hx('eccfc4'), hx('fbeee8'), None, 'yuvar', .2, goz=.018)
b('isikbalik', .45, .2, 320, .09, hx('10141c'), hx('26303c'), hx('5f7480'), None, 'catal', .3, goz=.05, isik=hx('6fe0ff'))
b('buzbalik', .6, .15, 260, .09, hx('9fc4d6'), hx('d3e6ee'), hx('f6fbff'), None, 'catal', .3, met=.3)
b('korbalik', .5, .18, 300, .1, hx('2a1410'), hx('5a2418'), hx('c65a22'), ('leke', hx('ff7a2a'), 11), 'yuvar', .4)
b('hayalet', .8, .1, 220, .06, hx('9aa3a0'), hx('c9cfca'), hx('eef0ea'), None, 'yuvar', .15, goz=.02)
b('kopek', 2.6, .56, 170, .5, hx('4a5a64'), hx('75858c'), hx('dfe6e6'), ('leke', hx('5f6f78'), 5), 'kopek', .75, prof=lambda t: (.13 + .87 * math.sin(math.pi * min(1, max(0, (t - .02) / .98)) ** .8) ** .9) * (1 if t < .8 else 1 - (t - .8) * .7), goz=.034, agiz=True)
b('derink', 3.0, .7, 160, .62, hx('17191c'), hx('2e2f33'), hx('6a625c'), ('leke', hx('0c0d0f'), 4), 'kopek', .55, prof=lambda t: (.14 + .86 * math.sin(math.pi * min(1, max(0, t)) ** .75) ** .8) * (1 if t < .85 else 1.02 - (t - .85) * .3), goz=.05, isik=hx('ff5a3a'), agiz=True)
b('orkinos', 1.8, .5, 170, .34, hx('0f2436'), hx('5d7684'), hx('e6ecec'), None, met=.6, purus=.18, sirt=.4)
@gorev
def fok():
    sahne(orn=40); m = mat(hx('8a94a0'), hx('3f4853'), 7, .3, bump=.1, coat=.8); organik([govde([(-.9, 0, .06, .08), (-.6, 0, .14, .15), (-.1, 0, .25, .25), (.35, .02, .24, .23), (.62, .05, .16, .15), (.8, .06, .15, .14), (.95, .03, .07, .07)], m)], m, .025); levha([(-.85, .0), (-1.12, .17), (-1.18, .05), (-1.0, -.0), (-1.18, -.1), (-1.1, -.18)], m, 0, .03); levha([(.3, -.1), (.12, -.42), (.02, -.4), (.08, -.1)], m, -.2, .03); kure((.83, -.11, .1), .032, mat((.004, .004, .005), rough=.02, coat=1, bump=0)); kure((.955, 0, .035), .03, mat((.01, .01, .012), rough=.2, bump=0)); cek('fok', -1.25, 1.05, -.5, .36, 170)
@gorev
def kaplumbaga():
    sahne(orn=40); s = mat(hx('4a5a2a'), hx('8a6a34'), 5, .35, bump=.3, coat=.6, tip='voro', oran=.35, sert=.2); d = mat(hx('8fa070'), hx('3c4a30'), 14, .5, bump=.2, tip='voro', coat=.3); kure((0, 0, .03), .38, s, (1.15, .8, .55), n=5); kure((0, 0, -.06), .34, mat(hx('d8c890'), rough=.5), (1.1, .8, .35)); organik([kapsul((.36, 0, 0), (.56, 0, .05), .08, .09), kure((.6, 0, .06), .1, sc=(1.2, .9, .9))], d, .015); kure((.64, -.075, .09), .02, mat((.004,) * 3, rough=.03, bump=0)); levha([(.28, -.05), (.12, -.4), (-.12, -.6), (-.1, -.42), (.1, -.08)], d, -.2, .035); levha([(-.32, -.03), (-.5, -.22), (-.58, -.16), (-.38, .02)], d, -.1, .03); cek('kaplumbaga', -.62, .76, -.62, .3, 200)
@gorev
def vatoz():
    sahne(orn=40); m = mat(hx('5a4a3a'), hx('8a7860'), 8, .5, bump=.15, coat=.3); govde([(-.35, 0, .02, .1), (-.15, .0, .06, .5), (.1, .01, .08, .6), (.3, 0, .06, .3), (.42, 0, .03, .08)], m); boru([(-.3, 0, 0), (-.7, 0, .04), (-1.2, 0, 0)], .022, m, .005); levha([(.25, .0), (.05, .24), (-.12, .3), (-.2, .02)], m, 0, .03); cek('vatoz', -1.25, .5, -.2, .36, 190)
def medusa(ad, c1, c2, e):
    def g():
        sahne(orn=56); m = mat(c1, c2, 5, .1, coat=1, bump=.06, bs=9, emit=e * .3, ec=c2, alpha=.3); pr = [(.365 * math.sin(a), .36 * math.cos(a) ** .9 if a < 1.55 else 0) for a in [i * 1.55 / 22 for i in range(23)]] + [(.35, -.04), (.33, -.05)]; torna(pr, m, 96); [kure((math.sin(a) * .345, -math.cos(a) * .345, -.03), .03, mat(c1, rough=.2, alpha=.5, bump=0, coat=1), (1, .6, 1.2), n=3) for a in [i / 22 * math.tau for i in range(22)]]; k = mat(c2, rough=.3, emit=e * .8, bump=0, alpha=.75)
        for i in range(16): a = i / 16 * math.tau; boru([(0, 0, .3), (math.cos(a) * .2, math.sin(a) * .2, .235), (math.cos(a) * .32, math.sin(a) * .32, .05)], .006, k)
        for i in range(4): a = i / 4 * math.tau + .5; kure((math.cos(a) * .11, math.sin(a) * .11, .2), .06, k, (1.2, 1, .5))
        cek(ad, -.42, .42, -.12, .42, 260)
    g.__name__ = ad; GOREV.append(g)
medusa('deniza', hx('dfe9ff'), hx('e0785a'), .5); medusa('mor', hx('8a4ae0'), hx('c030d8'), 1.3)
def kol(ad, c, c2, e, L=1.6, r=.02):      # sarkan kollar: dikey şerit, üst uç z=0
    def g():
        sahne(orn=40); random.seed(3); m = mat(c, c2, 6, .25, emit=e * .35, bump=.1, coat=.6, alpha=.6)
        for i in range(5): x = (i - 2) * .045; boru([(x, 0, -L * t / 10) if False else (x + math.sin(t * .9 + i * 1.7) * .03, random.uniform(-.03, .03), -L * t / 10) for t in range(11)], r * (1.5 if i == 2 else .55), m, .003)
        cek(ad, -.18, .18, -L, 0, 200)
    g.__name__ = ad; GOREV.append(g)
kol('deniza_kol', hx('ffd8c8'), hx('ff8f6a'), .3); kol('mor_kol', hx('d08aff'), hx('ff4af0'), 1.0, 2.2)
@gorev
def kestane():
    sahne(orn=40); random.seed(2); m = mat(hx('1c1420'), hx('3a1f38'), 8, .35, bump=.2, coat=.4); kure((0, 0, .16), .17, m, (1, 1, .85))
    for i in range(170):
        d = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(.25, 1))).normalized()
        if d.z > -.5: boru([tuple(d * .14 + Vector((0, 0, .16))), tuple(d * .3 + Vector((0, 0, .16))), tuple(d * random.uniform(.42, .52) + Vector((0, 0, .16)))], .011, m, .001, res=2)
    cek('kestane', -.54, .54, -.1, .7, 180)
# ---- bitki ve süs: taban z=0
def sus(ad, f, x, z0, z1, ppm, orn=36, isik='su'):
    def g(): sahne(isik, orn); random.seed(ad); f(); cek(ad, -x, x, z0, z1, ppm)
    g.__name__ = ad; GOREV.append(g)
def dal(m, p, y, r, d, n=2, aci=.5, uz=.2, duz=.3):
    if d == 0: kure(tuple(p), r * 1.15, m, n=2); return
    q = p + y * uz * random.uniform(.75, 1.25); boru([tuple(p), tuple((p + q) / 2 + Vector((random.uniform(-.02, .02), 0, 0))), tuple(q)], r, m, r * .78, res=3)
    for i in range(n if random.random() < .88 else 1): a = (i - (n - 1) / 2) * aci * 2 + random.uniform(-.25, .25); w = Vector((y.x * math.cos(a) - y.z * math.sin(a), y.y * .5 + random.uniform(-duz, duz), y.x * math.sin(a) + y.z * math.cos(a))).normalized(); dal(m, q, w, r * .8, d - 1, n, aci, uz * .85, duz)
CR = lambda a, b, **k: mat(hx(a), hx(b), 10, .55, bump=.35, bs=45, coat=.25, sss=.1, **k)
sus('mercan1', lambda: dal(CR('e8663a', 'a8301c'), Vector((0, 0, -.03)), Vector((0, 0, 1)), .055, 5, 2, .5, .26), .75, -.05, 1.3, 170)
sus('mercan2', lambda: [dal(CR('e0a0c8', '9a3f7c'), Vector((x, 0, -.03)), Vector((x * 1.3, 0, 1)).normalized(), .035, 4, 3, .38, .2) for x in (-.12, .14)], .72, -.05, .9, 180)
def beyin(): boz(kure((0, 0, .12), .42, mat(hx('c9b04a'), hx('6a6a24'), 22, .6, bump=.9, bs=16, tip='dalga'), (1.15, .9, .78), n=6), .06, 3)
sus('mercan3', beyin, .56, -.05, .56, 180)
def masa():
    m = CR('5fa8a0', '2f5f6a'); boru([(0, 0, -.05), (.02, 0, .25), (0, 0, .5)], [.1, .06, .1], m); o = boz(sil((0, 0, .54), .75, .07, m, n=80, pah=.02), .03, 4); [boru([(random.uniform(-.68, .68), y, .55), (random.uniform(-.7, .7) * .0 + 0, 0, 0)] if False else [(x, y, .56), (x + .01, y, .62 + random.random() * .05)], .022, m, .014, res=2) for x, y in [((random.random() * 2 - 1) * .68, -random.random() * .4) for _ in range(60)]]
sus('mercan4', masa, .82, -.05, .76, 160)
def yelpaze():
    m = CR('8a4fc0', '4a1f7a'); 
    def yp(p, a, r, d):
        if d == 0: return
        q = p + Vector((math.sin(a), 0, math.cos(a))) * random.uniform(.12, .2); boru([tuple(p), tuple(q)] if False else [tuple(p), tuple((p + q) / 2), tuple(q)], r, m, r * .8, res=2)
        for s in ((-.38, .3) if d % 2 else (-.25, .05, .4)): yp(q, a + s + random.uniform(-.1, .1), r * .75, d - 1)
    yp(Vector((0, 0, -.03)), 0, .035, 6)
sus('mercan5', yelpaze, .85, -.05, 1.15, 160)
def sunger():
    m = mat(hx('d9b23a'), hx('9a6a14'), 12, .8, bump=.8, bs=30)
    for x, h, r in ((-.2, .62, .11), (.02, .85, .13), (.24, .5, .1), (.1, .35, .09)): torna([(r * .7, -.05), (r, h * .5), (r * 1.1, h), (r * .8, h + .02), (r * .65, h * .8), (r * .5, h * .4)], m, yer=(x, random.uniform(-.1, .1), 0), rot=(0, x * .5, 0))
sus('sunger', sunger, .48, -.05, .95, 170)
def anemon():
    boru([(0, 0, -.04), (0, 0, .1), (0, 0, .2)], [.14, .11, .17], CR('b8552a', '7a2c18')); m = mat(hx('ffd9b0'), hx('ff8a6a'), 6, .3, trans=.3, coat=.5, bump=0)
    for i in range(46): a = random.random() * math.tau; r = random.random() ** .6; d = Vector((math.cos(a) * r, math.sin(a) * r * .8, 0)); boru([tuple(d * .14 + Vector((0, 0, .18))), tuple(d * .26 + Vector((0, 0, .32))), tuple(d * .36 + Vector((random.uniform(-.05, .05), 0, .42 - r * .12)))], .02, m, .014, res=3)
sus('anemon', anemon, .44, -.05, .5, 190)
sus('yildiz', lambda: organik([kure((0, 0, .05), .09, sc=(1, 1, .6))] + [kapsul((0, 0, .05), (math.cos(a) * .24, math.sin(a) * .13, .05 + math.sin(a) * .1), .062, .02) for a in [.3 + i * math.tau / 5 for i in range(5)]], mat(hx('e8562a'), hx('a82a14'), 26, .7, bump=.6, bs=50, tip='voro'), .014, 2), .3, -.1, .25, 230)
def ot(c1, c2, n, h, g):
    def f():
        m = mat(hx(c1), hx(c2), 4, .4, bump=.1, coat=.4, sss=.15)
        for i in range(n):
            x = random.uniform(-g, g); e = random.uniform(-.25, .25); u = h * random.uniform(.55, 1); w = random.uniform(.012, .022); N = 9; sol = [(x + e * (t / N) ** 2 + math.sin(t * .8 + i) * .02 - w * (1 - (t / N) ** 3), u * t / N) for t in range(N + 1)]; sag = [(a + 2 * w * (1 - (t / N) ** 3) + .002, b_) for t, (a, b_) in enumerate(sol)]; levha([(sol[0][0], -.05)] + sol + sag[::-1], m, random.uniform(-.15, .15), .006)
    return f
sus('ot1', ot('5f9a3a', '2a5a24', 30, .8, .35), .62, -.05, .85, 170); sus('ot2', ot('8a4a34', '4a1f1c', 22, .55, .3), .55, -.05, .6, 180)
@gorev
def yosun():      # dikey tekrar eden yosun parçası, 2 m
    sahne(orn=40); random.seed(5); sp = mat(hx('7a7a2a'), hx('4a5a1c'), 5, .4, bump=.1, coat=.4); y = mat(hx('8f8a2a'), hx('4f6a1c'), 3, .35, bump=.15, coat=.6, sss=.2); boru([(math.sin(i / 16 * math.tau) * .03, 0, i / 8) for i in range(17)], .022, sp)
    for i in range(12):
        z = i / 6 + .04; s = 1 if i % 2 else -1; x0 = math.sin(z / 2 * math.tau) * .03; kure((x0 + s * .05, 0, z), .032, y, (1.3, 1, .8)); u = random.uniform(.36, .5); N = 10
        us = [(x0 + s * (.06 + u * t / N), z + .02 + .16 * (t / N) - .2 * (t / N) ** 2 + .05 * math.sin(t / N * math.pi) + math.sin(t * 2.2) * .008) for t in range(N + 1)]; al = [(a, b_ - .1 * math.sin(math.pi * min(1, .1 + t / N * .9)) - .004) for t, (a, b_) in enumerate(us)]
        levha(us + al[::-1], y, random.uniform(-.06, .06), .006, .015)
    cek('yosun', -.6, .6, 0, 2, 130)
def tas(ad, c1, c2, up, s=1, tb=.3, isik=None):
    def f():
        random.seed(ad)
        for i in range(3): boz(kure((random.uniform(-.4, .4) * (i > 0), random.uniform(-.1, .3), .1), random.uniform(.22, .3) + .2 * (i == 0), mat(hx(c1), hx(c2), 6, .8, bump=.6, bs=10, up=hx(up)), (1.3, .9, .85), n=5), .16, 2.2, i * 3 + len(ad))
    sus(ad, f, .95, -.12, .75, 150)
tas('tas1', '5a564c', '2c2a26', '6f8a4a'); tas('tas2', '6a5a4a', '3a302a', 'b0a07a'); tas('tas3', '2a2628', '121012', '4a3a38'); tas('tas4', '4a5a68', '26323e', 'e8f4fa')
def buz(n, yon=1):
    def f():
        m = mat(hx('cfeeff'), rough=.08, trans=.8, ior=1.31, coat=1, bump=.12, emit=.06, ec=hx('8fd8ff'))
        for i in range(n): x = (i - (n - 1) / 2) * .2 + random.uniform(-.05, .05); h = random.uniform(.5, 1.25) * (1 - abs(x) * .6); o = boz(sil((x, random.uniform(-.1, .1), h / 2 - .05), .13, h, m, (0, x * .4, 0), r2=.01, n=9, pah=0), .02, 6)
    return f
sus('buz1', buz(5), .7, -.08, 1.25, 150); sus('buz2', buz(3), .5, -.08, 1.2, 160)
def baca_():
    m = mat(hx('3a302c'), hx('120e0e'), 6, .85, bump=.9, bs=9); o = torna([(.62, -.1), (.5, .15), (.36, .5), (.3, .9), (.26, 1.2), (.17, 1.22), (.15, 1.0)], m, 60); boz(o, .1, 3); o.data.update(); [boz(kure((random.uniform(-.45, .45), -.35 + abs(random.gauss(0, .1)), random.uniform(0, .35)), random.uniform(.08, .16), mat(hx('c98a2a'), hx('6a3a14'), 8, .7, bump=.5), n=4), .05, 5) for _ in range(6)]; kure((0, 0, 1.12), .16, mat(hx('ff6a1a'), hx('ffb040'), 9, .5, emit=5, ec=hx('ff5a12')), (1, 1, .5)); [boru([(x, -.36 + abs(x) * .3 - .0, .1), (x * .7 + .05, -.36, .45), (x * .6, -.3, .85)], .012, mat(hx('ff5a12'), emit=5, bump=0)) for x in (-.2, .12)]
sus('baca', baca_, .72, -.1, 1.32, 170, 48)
sus('korlu', lambda: (boz(kure((0, 0, .1), .32, mat(hx('241a18'), hx('0c0909'), 6, .8, bump=.8), (1.3, .9, .8), n=5), .15, 2.6), [boru([(x, -.3 + abs(x) * .3, z), (x + .09, -.33 + abs(x) * .2, z + .08), (x + .13, -.3 + abs(x) * .3, z + .2)], .013, mat(hx('ff5a12'), emit=6, bump=0)) for x, z in ((-.3, .03), (0, .0), (.14, .1), (-.12, .16))]), .55, -.1, .55, 170)
def tup_kurdu():
    for i in range(11): x = random.uniform(-.38, .38); h = random.uniform(.4, .95); t = (x + random.uniform(-.1, .1), random.uniform(-.15, .15), h); boru([(x * .5, 0, -.05), (x * .8, 0, h * .5), t], .035, mat(hx('e8e2d0'), hx('b0a488'), 8, .5, bump=.2)); [boru([t, (t[0] + math.sin(a) * .05, t[1], t[2] + .1), (t[0] + math.sin(a) * .09, t[1], t[2] + .17)], .016, mat(hx('d8241c'), rough=.4, coat=.5, bump=0), .008, res=2) for a in (-1.1, -.5, 0, .5, 1.1)]
sus('kurt', tup_kurdu, .6, -.05, 1.15, 160)
def isikli(c, e):
    def f():
        m = mat(hx(c), rough=.3, emit=e, bump=0); s = mat(hx('2a4a4a'), hx('16282c'), 8, .5, bump=.2)
        for i in range(8): x = random.uniform(-.3, .3); h = random.uniform(.25, .75); boru([(x * .4, 0, -.05), (x * .9, 0, h * .5), (x * 1.2, 0, h)], .016, s, .009); kure((x * 1.2, 0, h + .03), random.uniform(.035, .065), m, n=3)
    return f
sus('isikli', isikli('2fb8ff', 1.3), .46, -.05, .88, 180); sus('morlu', isikli('8a30ff', 1.5), .46, -.05, .88, 180)
# ---- kemik ve batık
def kaburga():
    m = KEMIK(); [boru([(x, 0, -.1), (x - .25, -.0, .9), (x + .1, 0, 1.9), (x + .75, 0, 2.45)], [.12, .11, .085, .03], m) for x in (-1.0, -.35, .3)]
sus('kaburga', kaburga, 1.4, -.1, 2.55, 110)
def kafatasi():
    m = KEMIK(); organik([kure((-.35, 0, .55), .48, sc=(1.1, .8, .95)), kapsul((.0, 0, .45), (1.15, 0, .28), .3, .13)], m, .03, 5); organik([kapsul((-.3, 0, .12), (1.05, 0, .02), .11, .07)], m, .03, 3); kure((-.12, -.36, .62), .15, mat((.01, .01, .01), rough=.9, bump=0), (1, .5, 1)); [sil((.25 + i * .11, -.16 + i * .008, .16), .03, .14, m, r2=.002, n=8, pah=0) for i in range(8)]
sus('kafatasi', kafatasi, 1.25, -.1, 1.1, 120)
sus('omur', lambda: [(sil((i * .24 - .5, 0, .14 + .03 * math.sin(i * 2)), .1, .15, KEMIK(), (0, math.pi / 2 + .1 * i, 0)), boru([(i * .24 - .5, 0, .2), (i * .24 - .56, 0, .42)], .035, KEMIK(), .015)) for i in range(5)], .75, -.05, .5, 150)
PAS = lambda: mat(hx('6a3f26'), hx('2c211c'), 7, .85, .4, bump=.6, bs=16, up=hx('5f7a5a'))
ESKI = lambda: mat(hx('5a4830'), hx('201810'), 3, .9, bump=.9, bs=12, up=hx('5a6a44'))
def gemi():
    t = ESKI(); [boru([(x, 0, -.2), (x + .12 * x, 0, 1.0), (x * 1.25, 0, 2.1 + .3 * math.sin(x * 2))], .1, t, .07) for x in (-1.8, -1.1, -.4, .3, 1.0, 1.7)]
    for i in range(6):
        z = .15 + i * .27; a, b_ = -2.1 - i * .07 + random.uniform(0, .5), 2.0 + i * .06 - random.uniform(0, 1.1); kutu(((a + b_) / 2, -.12, z), (b_ - a, .05, .24), t, (0, random.uniform(-.02, .02), 0), .015)
    kutu((-.2, -.1, 1.85), (3.4, .12, .12), t, (0, .05, 0)); [halka((x, -.16, .85), .15, .035, PIRINC_(), (math.pi / 2, 0, 0)) for x in (-1.2, .1)]
PIRINC_ = lambda: mat(hx('9a7a3a'), hx('3f6a5a'), 5, .4, .9, bump=.3, oran=.5)
sus('gemi', gemi, 2.6, -.2, 2.5, 100)
sus('direk', lambda: (boru([(-.5, 0, -.1), (-.1, 0, 1.6), (.35, 0, 3.4)], .13, ESKI(), .07), boru([(-.75, -.1, 2.3), (.1, -.12, 2.35), (.95, -.1, 2.15)], .06, ESKI()), [boru([(x, -.1, 2.25), (x * .6 + .1, -.05, 1.3), (-.25, 0, .8)], .012, mat(hx('8a7a55'), rough=.9)) for x in (-.65, .8)]), 1.05, -.1, 3.45, 95)
def capa(): m = PAS(); boru([(0, 0, .15), (.05, 0, .8), (.12, 0, 1.45)], .07, m); boru([(-.6, 0, .55), (-.4, 0, .12), (0, 0, .02), (.42, 0, .02), (.62, 0, .4)], [.03, .07, .09, .07, .03], m); boru([(-.2, 0, 1.25), (.42, 0, 1.15)] if False else [(-.2, 0, 1.25), (.1, 0, 1.2), (.42, 0, 1.15)], .045, m); halka((.13, 0, 1.58), .1, .03, m, (math.pi / 2, 0, 0))
sus('capa', capa, .75, -.08, 1.75, 130)
sus('top', lambda: (torna([(0, -.8), (.16, -.78), (.2, -.6), (.17, 0), (.13, .7), (.17, .75), (.17, .82), (.1, .82), (.1, .6)], PAS(), yer=(0, 0, .22), rot=(0, math.pi / 2 - .1, 0)), kutu((-.2, 0, .02), (.7, .4, .14), ESKI())), 1, -.1, .55, 130)
sus('fici', lambda: (torna([(0, -.36), (.24, -.36), (.31, 0), (.24, .36), (0, .36)], ESKI(), yer=(0, 0, .28), rot=(0, 1.35, 0)), [halka((x, 0, .28 - x * .2), .285, .014, PAS(), (0, 1.35, 0)) for x in (-.18, .18)]), .5, -.08, .65, 150)
@gorev
def zincir():
    sahne(orn=36); m = PAS()
    for i in range(8): halka((0, 0, .125 + i * .25), .12, .04, m, (math.pi / 2, 0, 0) if i % 2 else (math.pi / 2, 0, math.pi / 2), (1, 1.35, 1))
    cek('zincir', -.25, .25, 0, 2, 100)
@gorev
def can():       # dalış çanı
    sahne(orn=48); m = mat(hx('b98a3c'), hx('4f7a68'), 4, .32, 1, bump=.15, oran=.66, sert=.15); torna([(.02, 1.75), (.3, 1.72), (.6, 1.5), (.78, 1.0), (.86, .2), (.95, 0), (.88, 0), (.8, .2)], m, 64); [halka((0, 0, z), r, .03, m) for z, r in ((.2, .87), (1.0, .79), (1.5, .61))]; [(sil((x, -math.sqrt(max(0, .8 ** 2 - x * x)), .62), .17, .12, m, (math.pi / 2, 0, -x)), sil((x, -math.sqrt(max(0, .8 ** 2 - x * x)) - .05, .62), .13, .05, mat(hx('ffb050'), rough=.1, emit=1.1, bump=0), (math.pi / 2, 0, -x))) for x in (-.42, .1)]; halka((0, 0, 1.85), .1, .035, m, (math.pi / 2, 0, 0)); cek('can', -1, 1, -.05, 2, 170, az=1)
@gorev
def kayipdalgic():   # hava bekleyen dalgıç (eski tulum)
    sahne(orn=44); a = mat(hx('8a6a3a'), hx('4a3820'), 8, .7, bump=.3, bs=30); k = mat(hx('b9793a'), hx('5a8a78'), 5, .3, 1, bump=.1, oran=.65); organik([kapsul((0, 0, .3), (.05, 0, .75), .2, .19), kapsul((.05, -.15, .8), (.28, -.2, .5), .08, .06), kapsul((-.02, .1, .8), (-.25, .1, .5), .08, .06), kapsul((-.03, 0, .28), (.35, -.1, .32), .12, .09), kapsul((.35, -.1, .32), (.42, -.1, .03), .09, .07), kapsul((-.03, .1, .25), (.2, .1, .08), .11, .09)], a, .02); organik([kure((.07, 0, .88), .14, sc=(1.2, 1, .8))], a, .02); [organik([kure((x, y, z), .085, sc=(1.4, 1, .8))], mat((.02, .02, .022), rough=.5, bump=.2), .015) for x, y, z in ((.47, -.12, .03), (.27, .1, .04), (.31, -.2, .47))]; kure((.07, 0, 1.08), .2, k); halka((.06, 0, .9), .17, .03, k); sil((.2, -.12, 1.09), .1, .06, k, (math.pi / 2, 0, .9)); sil((.222, -.142, 1.09), .075, .04, mat(hx('ffe0a0'), emit=1.6, rough=.1, bump=0), (math.pi / 2, 0, .9)); cek('kayipdalgic', -.45, .65, -.05, 1.35, 170)
# ---- fosiller: 6 iskelet, 4 parça; aynı kadrajda ayrı ayrı çekilir
def iskelet(no):
    def g():
        for par in range(4):
            sahne(orn=36); random.seed(no); m = mat(hx('e6d8b4'), hx('9a7f52'), 7, .55, bump=.35, bs=16)
            def omurga(nok, r0, r1, n): 
                for i in range(n):
                    t = i / (n - 1); u = t * (len(nok) - 1); j = min(len(nok) - 2, int(u)); p = Vector(nok[j]).lerp(Vector(nok[j + 1]), u - j); r = r0 + (r1 - r0) * t; q = (Vector(nok[j + 1]) - Vector(nok[j])).normalized(); sil(tuple(p), r, r * 1.5, m, q.to_track_quat('Z', 'Y').to_euler(), n=14); boru([tuple(p), tuple(p + Vector((-r * .5, 0, r * 2.6)))], r * .4, m, r * .15, res=2) if False else boru([tuple(p), tuple(p + Vector((-r * .3, 0, r * 1.5))), tuple(p + Vector((-r * .6, 0, r * 2.6)))], r * .4, m, r * .15, res=2)
            def kab(x0, x1, z, h, n, r=.03, eg=.25): [boru([(x, 0, z), (x - eg * .5, -.12, z - h * .45 * k), (x + eg * .3, -.05, z - h * k)], r, m, r * .4, res=3) for x, k in [(x0 + (x1 - x0) * i / (n - 1), .65 + .35 * math.sin(math.pi * (i + 1) / (n + 1))) for i in range(n)]]
            koyu = mat((.01, .008, .006), rough=1, bump=0)
            def kafa(x, z, r, u, dis=6, ince=.35): organik([kure((x, 0, z), r, sc=(1.15, .8, 1)), kapsul((x + r * .5, 0, z - r * .15), (x + r + u, 0, z - r * .25), r * .6, r * ince * .6)], m, .02, 4); organik([kapsul((x, 0, z - r * .85), (x + r * .9 + u, 0, z - r * .75), r * .22, r * .14)], m, .015, 2); kure((x + r * .35, -r * .68, z + r * .2), r * .3, koyu, (1, .5, 1)); [sil((x + r + u * i / dis, -r * .2, z - r * .55), r * .06, r * .3, m, r2=.001, n=6, pah=0) for i in range(dis)]
            if no == 0:   # yelken balığı
                if par == 0: kafa(.95, 0, .2, .12, 4); boru([(1.2, 0, 0), (1.6, 0, .02), (1.95, 0, .04)], .045, m, .006)
                if par == 1: omurga([(.72, 0, 0), (.3, 0, .05)], .06, .07, 6); [boru([(x, 0, .1), (x - .05, 0, .5), (x - .12, 0, .85 - abs(x - .4) * .5)], .018, m, .006) for x in (.7, .58, .46, .34)]
                if par == 2: omurga([(.22, 0, .05), (-.55, 0, .03)], .07, .055, 9); kab(.6, -.35, .0, .42, 9, .024); [boru([(x, 0, .1), (x - .06, 0, .5), (x - .14, 0, .8 - abs(x) * .4)], .018, m, .006) for x in (.2, .06, -.08, -.22, -.36)]
                if par == 3: omurga([(-.62, 0, .03), (-1.3, 0, 0)], .05, .025, 9); [boru([(-1.3, 0, 0), (-1.45, 0, s * .25), (-1.72, 0, s * .55)], .03, m, .008) for s in (-1, 1)]
            if no == 1:   # taş kaplumbağa
                if par == 0: kafa(1.15, .05, .2, .1, 0)
                if par == 1: omurga([(.98, 0, .02), (.65, 0, .1)], .06, .06, 5); boru([(.6, -.2, -.1), (.75, -.3, -.4), (.5, -.3, -.75)], .07, m, .03); [boru([(.5, -.3, -.75), (.4 - k * .08, -.3, -.85), (.2 - k * .1, -.3, -.9 + k * .03)], .025, m, .01) for k in range(3)]
                if par == 2: boz(kure((0, 0, .0), .75, mat(hx('d8c79c'), hx('7f6840'), 4, .6, bump=.6, bs=7, tip='voro', oran=.25, sert=.2), (1.05, .7, .62), n=5), .03, 3)
                if par == 3: omurga([(-.78, 0, -.05), (-1.25, 0, -.15)], .05, .02, 6); boru([(-.55, -.2, -.2), (-.75, -.3, -.5), (-1.0, -.3, -.62)], .06, m, .025)
            if no == 2:   # sarmal kabuklu
                T = 150; sp = [(math.cos(t * .125) * (.1 + t * .0052), 0, math.sin(t * .125) * (.1 + t * .0052)) for t in range(T)]; s = mat(hx('d8b98a'), hx('8a5a34'), 6, .4, bump=.4, coat=.3); a = [(0, 45), (45, 85), (85, 118), (118, 150)][3 - par]; q = sp[a[0]:min(T, a[1] + 1)]; boru(q, [.03 + (a[0] + i) * .00145 for i in range(len(q))], s); [halka(sp[t], .036 + t * .00146, .009, s, (math.pi / 2 * 0, 0, 0) if False else Vector((-math.sin(t * .125), 0, math.cos(t * .125))).to_track_quat('Z', 'Y').to_euler()) for t in range(a[0] + 2, a[1], 4)]
                if par == 0: [boru([(sp[-1][0], 0, sp[-1][2]), (sp[-1][0] + .25, 0, sp[-1][2] + .15 * k), (sp[-1][0] + .55, 0, sp[-1][2] + .3 * k + .12)], .035, m, .008) for k in (-1.6, -.6, .4, 1.3)]
            if no == 3:   # buz foku
                if par == 0: kafa(1.1, .15, .2, .1, 5, .6)
                if par == 1: omurga([(.92, 0, .12), (.55, 0, .05)], .055, .065, 6); boru([(.5, -.15, -.05), (.4, -.25, -.4), (.15, -.25, -.55)], .055, m, .03); [boru([(.15, -.25, -.55), (-.05, -.25, -.55 - k * .07), (-.22, -.25, -.52 - k * .1)], .02, m, .008) for k in range(4)]
                if par == 2: omurga([(.45, 0, .04), (-.45, 0, .0)], .07, .06, 10); kab(.5, -.35, -.02, .5, 10, .028)
                if par == 3: omurga([(-.55, 0, 0), (-1.1, 0, -.02)], .055, .035, 7); [boru([(-1.1, 0, -.02), (-1.4, 0, k * .09), (-1.65, 0, k * .16)], .028, m, .01) for k in (-2, -1, 0, 1, 2)]
            if no == 4:   # uzun boyun
                if par == 0: kafa(1.5, .75, .13, .1, 6)
                if par == 1: omurga([(1.4, 0, .7), (1.15, 0, .62), (.85, 0, .35), (.5, 0, .05)], .04, .075, 17)
                if par == 2: omurga([(.42, 0, .02), (-.5, 0, -.0)], .08, .07, 10); kab(.4, -.45, -.02, .5, 9, .03); [(boru([(x, -.2, -.25), (x - .15, -.3, -.5), (x - .4, -.3, -.8)], .06, m, .02), boru([(x - .02, -.2, -.25), (x - .2, -.3, -.5), (x - .5, -.3, -.72)], .045, m, .015)) for x in (.45, -.35)]
                if par == 3: omurga([(-.58, 0, 0), (-1.1, 0, -.1), (-1.7, 0, .0)], .06, .015, 14)
            if no == 5:   # eski balina
                if par == 0: organik([kure((1.0, 0, .05), .28, sc=(1.1, .8, .9)), kapsul((1.2, 0, .05), (1.85, 0, -.05), .16, .04)], m, .025, 4); organik([boru([(.95, -.12, -.2), (1.4, -.16, -.32), (1.8, -.05, -.16)], .055, m, .03)], m, .02, 2); kure((1.02, -.24, .02), .07, koyu, (1, .5, 1))
                if par == 1: omurga([(.72, 0, .06), (.4, 0, .1)], .08, .1, 4); boru([(.55, -.2, -.1), (.45, -.3, -.4), (.2, -.3, -.6)], .06, m, .035); [boru([(.2, -.3, -.6), (.02, -.3, -.66 - k * .06), (-.12, -.3, -.7 - k * .08)], .022, m, .01) for k in range(4)]
                if par == 2: omurga([(.28, 0, .1), (-.7, 0, .06)], .1, .085, 10); kab(.4, -.5, .04, .72, 10, .034, .3)
                if par == 3: omurga([(-.82, 0, .05), (-1.75, 0, 0)], .08, .025, 11); [boru([(-1.75, 0, 0), (-1.88, 0, s * .1), (-2.0, 0, s * .28)], .03, m, .008) for s in (-1, 1)]
            cek(f'fosil{no}_{par}', -2.05, 2.05, -1.0, 1.0, 95)
    g.__name__ = f'fosil{no}'; return g
for i in range(6): gorev(iskelet(i))
# ---- bekçiler
@gorev
def b_yengec():
    K = lambda: mat(hx('9a4a2a'), hx('3a1f18'), 6, .4, bump=.6, bs=12, coat=.5, up=hx('5a7a3a'))
    sahne(orn=48); o = boz(kure((0, 0, 0), 1, K(), (1.35, .8, .72), n=6), .12, 2.4); [sil((math.cos(a) * 1.28, -.2, math.sin(a) * .66), .09, .32, K(), (0, math.pi / 2 - a, 0), r2=.01, n=10) for a in [.2 + i * .3 for i in range(10)]]
    [(boru([(s * .3, -.72, .3), (s * .36, -.85, .6), (s * .38, -.9, .82)], .07, K()), kure((s * .38, -.92, .88), .1, mat(hx('2a1408'), rough=.06, coat=1, bump=0)), kure((s * .38, -1.0, .88), .05, mat((.004,) * 3, rough=.03, bump=0))) for s in (-1, 1)]; [boru([(s * .1, -.85, -.2), (s * .22, -.95, -.38), (s * .06, -.95, -.5)], .07, K(), .03) for s in (-1, 1)]; cek('b_yengec', -1.6, 1.6, -.9, 1.15, 130)
    sahne(orn=48); m = K(); organik([kure((.55, 0, 0), .4, sc=(1.25, .7, .95)), kapsul((.75, 0, .25), (1.5, 0, .22), .2, .05), kapsul((-.1, 0, 0), (.3, 0, 0), .15, .2)], m, .03, 4); organik([kapsul((.65, 0, -.2), (1.45, 0, -.02), .17, .045)], m, .03, 3); [kure((.95 + i * .13, -.04, .1 - i * .01), .045, mat(hx('e8d8b8'), rough=.4), n=3) for i in range(4)]; cek('b_kiskac', -.3, 1.65, -.5, .6, 130)
    sahne(orn=40); m = K(); boru([(0, 0, 0), (.6, 0, .35), (.75, 0, .4)], .13, m, .1); boru([(.75, 0, .4), (1.05, 0, -.2), (1.15, 0, -.85)], .1, m, .02); cek('b_bacak', -.15, 1.3, -.9, .6, 110)
@gorev
def b_muren():
    sahne(orn=48); L = 7; m = balik(L, .95, .7, hx('2f3a22'), hx('66682e'), hx('b8a860'), ('leke', hx('1c2014'), 4.5), 'yuvar', 0, prof=lambda t: (.12 + .88 * min(1, t * 2.2) ** .6) * (1 if t < .84 else (1.1 * max(.05, 1 - ((t - .84) / .17) ** 2.4)) ** .8), goz=.1, purus=.3); kure((2.75, -.3, .2), .075, mat(hx('8a7a30'), rough=.06, coat=1, bump=0), (1, .5, 1)); kure((2.77, -.335, .2), .05, mat((.004,) * 3, rough=.03, bump=0), (.7, .4, 1)); levha([(-3.4, .1), (-2.5, .5), (-1, .62), (.8, .66), (1.9, .62), (2.1, .4), (0, .38), (-2, .3)], m, 0, .05)
    a = mat(hx('5a1414'), rough=.3, coat=.8, bump=.1); organik([kapsul((3.35, -.12, -.12), (2.65, -.3, -.2), .08, .03)], a, .03, 2); d = mat(hx('f0e8d0'), rough=.2, bump=0); [(sil((2.75 + i * .1, -.3 + i * .022, -.12), .025, .16, d, (math.pi, 0, 0), r2=.002, n=6, pah=0), sil((2.8 + i * .1, -.3 + i * .022, -.24), .022, .13, d, r2=.002, n=6, pah=0)) for i in range(7)]; cek('b_muren', -4.2, 3.7, -.65, .8, 110)
@gorev
def b_fener():
    sahne(orn=56); d = mat(hx('2a2024'), hx('100c10'), 5, .5, bump=.8, bs=10, coat=.5); organik([kure((0, 0, .0), 1.0, sc=(1.15, .8, .95)), kapsul((-.8, 0, 0), (-1.7, 0, .05), .5, .18)], d, .05, 4)
    ag = mat(hx('4a0f12'), rough=.4, bump=.3, coat=.6); kure((.72, -.18, -.12), .62, ag, (.85, .85, .62)); [boru([(.25, -.75, z), (.8, -.8, z + .12 * s), (1.22, -.4, z + .05 * s), (1.32, 0, z)], .13, d) for z, s in ((.32, 1), (-.58, -1))]
    t = mat(hx('d8d8b8'), rough=.15, trans=.3, bump=0, coat=1); [(sil((.35 + i * .115, -.86 + i * i * .009, .12), .035, random.uniform(.32, .6), t, (math.pi, .1, 0), r2=.002, n=8, pah=0), sil((.4 + i * .115, -.86 + i * i * .009, -.38), .035, random.uniform(.3, .55), t, (0, .1, 0), r2=.002, n=8, pah=0)) for i in range(8)]
    kure((.35, -.74, .62), .1, mat(hx('8aa6a8'), rough=.05, coat=1, emit=.1, bump=0)); kure((.37, -.81, .62), .055, mat((.004,) * 3, rough=.02, bump=0)); [levha([(-.2, -.3), (-.6, -.85), (-.75, -.75), (-.5, -.2)], d, -.8, .04), levha([(-1.55, .1), (-2.1, .6), (-2.2, .1), (-2.1, -.4), (-1.55, .0)], d, 0, .05), levha([(-.3, .85), (-.6, 1.25), (-.9, 1.1), (-.9, .55)], d, 0, .04)]; boru([(.3, 0, .9), (.6, -.1, 1.5), (1.15, -.15, 1.62), (1.45, -.2, 1.35)], .05, d, .025); kure((1.47, -.2, 1.28), .13, mat(hx('9ff0ff'), emit=9, bump=0)); cek('b_fener', -2.3, 1.75, -1.2, 1.8, 120)
@gorev
def b_kaplum():
    sahne(orn=48); k = mat(hx('2c2220'), hx('0f0b0b'), 4, .7, bump=.9, bs=7); o = boz(kure((0, 0, 0), 1.25, k, (1.2, .8, .7), n=6), .16, 2); l = mat(hx('ff5a12'), hx('ffc040'), 5, .5, emit=6, ec=hx('ff5210'), bump=0); random.seed(9)
    for i in range(11): x = random.uniform(-1.1, .9); z = random.uniform(-.1, .5); y = -math.sqrt(max(.05, 1 - (x / 1.5) ** 2 - (z / .88) ** 2)) * 1.0 - .04; boru([(x, y, z), (x + random.uniform(-.15, .2), y - .02, z + .13), (x + random.uniform(.0, .35), y + .02, z + .28)], .028, l)
    [boz(torna([(.3, 0), (.2, .3), (.1, .32), (.08, .1)], k, 24, yer=(x, -.2, .72 - abs(x) * .22)), .04, 4) for x in (-.6, .1, .65)]; [kure((x, -.2, .98 - abs(x) * .22), .1, l, (1, 1, .5)) for x in (-.6, .1, .65)]; kure((0, 0, -.42), 1.1, mat(hx('6a5a48'), hx('3a2e26'), 6, .6, bump=.4), (1.15, .75, .4), n=5); cek('b_kaplum', -1.65, 1.65, -.95, 1.2, 130)
    d = lambda: mat(hx('5a4a3c'), hx('2a201a'), 12, .55, bump=.5, tip='voro', coat=.3)
    sahne(orn=44); m = d(); organik([kapsul((0, 0, 0), (.55, 0, .08), .27, .28), kure((.75, 0, .1), .34, sc=(1.2, .85, .9)), kapsul((.9, 0, .02), (1.18, 0, -.05), .2, .08)], m, .03, 4); kure((.86, -.26, .2), .07, mat(hx('ffb02a'), emit=3, bump=0)); boru([(1.2, -.08, -.07), (.95, -.25, -.12), (.75, -.27, -.1)], .015, mat((.01,) * 3, bump=0)); cek('b_kapkafa', -.25, 1.3, -.4, .55, 130)
    sahne(orn=40); m = d(); levha([(0, .16), (.5, .18), (1.1, .0), (1.5, -.3), (1.1, -.22), (.5, -.16), (0, -.18)], m, 0, .12); cek('b_yuzgec', -.1, 1.6, -.4, .3, 120)
@gorev
def b_ahtapot():
    m = lambda: mat(hx('7a2a34'), hx('2a1020'), 5, .35, bump=.5, bs=9, coat=.7, sss=.1)
    sahne(orn=56); organik([kure((0, 0, .55), 1.0, sc=(1, .85, 1.25)), kure((0, 0, -.6), .72, sc=(1.1, .8, .7))], m(), .05, 6); [(kure((s * .5, -.72, -.35), .25, m(), (1.1, .7, 1)), kure((s * .52, -.84, -.33), .18, mat(hx('ffd87a'), rough=.05, coat=1, emit=.9, bump=0), (1, .6, .8)), kutu((s * .52, -.96, -.33), (.22, .03, .05), mat((.004,) * 3, rough=.03, bump=0), pah=.02)) for s in (-1, 1)]; random.seed(6); [kure((math.sin(a) * r, -.84 * math.sqrt(max(.02, 1 - r * r)), .6 + math.cos(a) * r * 1.1), random.uniform(.03, .08), mat(hx('d87a5a'), rough=.4, bump=0), (1, .4, 1), n=3) for a, r in [(random.random() * 6.28, random.uniform(.2, .85)) for _ in range(26)]]; cek('b_ahtapot', -1.15, 1.15, -1.2, 1.85, 130)
    sahne(orn=44); boru([(5 * i / 40, 0, 0) for i in range(41)], [.27 * (1 - i / 43) ** .8 + .01 for i in range(41)], m()); [sil((.2 + i * .19, -.05, -.24 * (1 - i / 27) ** .8), .1 * (1 - i / 30), .09, mat(hx('e8b8a0'), rough=.35, coat=.6, bump=0), (0, 0, 0), n=20) for i in range(24)]; cek('b_dokunac', 0, 5.1, -.4, .32, 110)
@gorev
def goz():
    sahne(orn=72); d = mat(hx('4a4438'), hx('1c1a16'), 5, .55, bump=.9, bs=8, coat=.4, up=hx('3a4a34')); o = boz(kure((0, .9, 0), 3.4, d, (1.25, .5, .8), n=6), .35, .9)
    kure((0, -.55, 0), 1.25, mat(hx('14100a'), rough=.05, coat=1, bump=0), (1.15, .5, 1)); m = mat(hx('ffb43a'), hx('5a2a08'), 9, .12, coat=1, bump=.15, emit=1.1, tip='dalga'); torna([(.24, 0), (.5, .06), (.86, .02), (1.02, -.1)], m, 80, yer=(0, -1.12, 0), rot=(math.pi / 2, 0, 0)); kure((0, -1.12, 0), .34, mat((.002,) * 3, rough=.02, coat=1, bump=0), (.75, .3, 1.15)); kure((0, -.7, 0), 1.16, CAM_(), (1.1, .56, .98)); [boz(boru_mesh([(-1.75, -.6, s * .12), (-.9, -1.0, s * .85), (0, -1.12, s * 1.12), (.9, -1.0, s * .85), (1.75, -.6, s * .12)], .34 if s > 0 else .28, d), .12, 2) for s in (-1, 1)]; cek('goz', -3.4, 3.4, -2.3, 2.3, 130)
def CAM_(): return mat((1, 1, 1), rough=.01, trans=1, ior=1.2, bump=0)
def boru_mesh(n, r, m): o = boru(n, r, m); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.convert(target='MESH'); return bpy.context.object
if __name__ == '__main__': calistir()
