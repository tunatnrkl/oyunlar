from ortak import *
# seviye renkleri: (ana, ikinci, vurgu, metal, metal pürüz)
P = [('6b5a45','4a3d30','8a7350','6e5a3c',.6),('2c3436','1d2324','7d8a8c','7c7f80',.45),('24323f','16202a','c0762c','8a8c8e',.4),('1f4a57','12303a','d9a441','98876a',.38),
 ('273b2f','18261e','d8c35a','a08a5a',.35),('7a2f22','3a1712','e0b15c','b08646',.32),('8a6a35','4b3a1e','d99a4a','c07a35',.25),('3a4550','20272e','e07b2e','c98a45',.22),
 ('54606a','2a3138','58b4c4','b9c0c4',.2),('1c2b45','0e1626','6fc3e8','c9ced2',.17),('3d2440','1c1020','d6a0ff','cfc7bb',.15),('20222a','101116','ff9a4a','e0b061',.13),('d8dcdc','8d9698','59e0d0','e9d9a8',.1)]
def ms(L):
    a, b, v, k, r = P[L]; c1, c2 = hx(a), hx(b)
    return dict(ana=mat(c1, c2, 9, .62 - L * .02, bump=.22, bs=38, coat=.25, oran=.55), koyu=mat(c2, None, rough=.5, bump=.2, bs=40, coat=.2), vur=mat(hx(v), None, rough=.4, bump=.08, coat=.4),
                met=mat(hx(k), tuple(x * .55 for x in hx(k)), 7, r, 1, bump=.08, bs=20), cam=mat((.02, .05, .07), rough=.04, coat=1, bump=0, metal=.3), isik=mat(hx(v), rough=.3, emit=5 + L * .3, bump=0), ten=mat(hx('b98362'), hx('8f5b42'), 6, .5, sss=.2, bump=.05), sac=mat((.02, .016, .012), rough=.6), lastik=mat((.012, .013, .015), rough=.42, bump=.1, coat=.3))
PP = 150
def giysi(L):
    def f():
        # gövde: x=0 kalça, x=.62 boyun, sırt +z
        sahne(); m = ms(L)
        organik([kure((.05, 0, 0), .165, sc=(1.1, .9, .95)), kure((.28, 0, .01), .16, sc=(1.4, .95, .95)), kure((.47, 0, .02), .195, sc=(1.05, 1.05, 1)), kapsul((.55, 0, .03), (.66, 0, .04), .1, .085)], m['ana'], .016, 8)
        halka((.09, 0, 0), .165, .024, m['koyu'], (0, math.pi / 2, 0)); kutu((.09, -.16, -.03), (.06, .03, .06), m['met'])
        boru([(.13, -.13, .1), (.3, -.165, .06), (.47, -.19, .06), (.6, -.12, .1)], .018, m['koyu']); boru([(.13, -.14, -.07), (.3, -.165, -.08), (.5, -.18, -.05), (.6, -.1, .0)], .014, m['vur'] if L else m['koyu'])
        if L >= 2: halka((.63, 0, .04), .1, .025, m['met'], (0, math.pi / 2, 0))
        if L >= 4:
            for i in range(min(3, L - 3)): levha([(.2 + i * .1, -.02), (.28 + i * .1, -.02), (.27 + i * .1, .09), (.21 + i * .1, .09)], m['vur'], -.172 - .008 * i, .014)
        if L >= 6: kure((.5, -.17, .06), .1, m['met'], (1.1, .4, .9)); kure((.33, -.15, .0), .09, m['met'], (1.1, .35, .8))
        if L >= 8:
            for i in range(4): halka((.17 + i * .085, 0, .005), .168 - .004 * i, .01, m['met'], (0, math.pi / 2, 0))
        if L >= 9: kure((.5, -.215, .06), .035, m['isik']); boru([(.12, -.165, .0), (.3, -.185, .0), (.46, -.21, .03)], .008, m['isik'])
        cek(f'govde{L}', -.2, .82, -.3, .32, PP)
        # kafa: yüz +x
        sahne(); m = ms(L)
        if L <= 2:
            organik([kure((0, 0, 0), .145, sc=(1, .85, 1.08)), kure((.06, 0, -.07), .1, sc=(1, .8, .9))], m['ten'], .012); organik([kure((-.02, 0, .015), .162, sc=(1, .9, 1.06)), kure((-.06, 0, -.1), .1)], m['ana'], .012)
            kure((.12, 0, -.05), .03, m['ten']); kutu((.115, 0, .035), (.1, .23, .115), m['lastik'], pah=.035); kutu((.165, 0, .035), (.02, .19, .08), m['cam'], pah=.02); boru([(.0, -.15, .04), (-.1, -.13, .05), (-.15, 0, .05)], .016, m['lastik'])
            if L < 2: boru([(.13, -.1, -.09), (.02, -.16, -.06), (-.04, -.15, .1), (-.09, -.13, .3)], .018, m['vur'])
            kure((.15, 0, -.1), .035, m['met'], (1, 1.3, .8))
        elif L <= 5:
            organik([kure((-.01, 0, 0), .165, sc=(1.02, .92, 1.06)), kure((-.05, 0, -.1), .11)], m['ana'], .012)
            o = kure((.065, 0, -.005), .15, m['cam'], (.85, .9, .95)); halka((.045, 0, -.005), .142, .02, m['met'], (0, math.pi / 2 + .12, 0)); kure((.17, 0, -.11), .05, m['met'], (1, 1.2, .8)); sil((.2, -.05, -.11), .022, .05, m['lastik'], (0, math.pi / 2, 0))
            kutu((.0, -.14, .1), (.12, .05, .05), m['koyu']); sil((.07, -.14, .1), .028, .03, m['isik'], (0, math.pi / 2, 0))
        elif L <= 8:
            kure((0, 0, .01), .19, m['met'], (1, 1, 1.02)); halka((0, 0, -.14), .15, .03, m['met'])
            for a in (0, 1): p = (.165, 0, .02) if a == 0 else (.06, -.17, .03); r = (0, math.pi / 2, 0) if a == 0 else (math.pi / 2, 0, .35); sil(p, .09, .06, m['met'], r); sil((p[0] + (.028 if a == 0 else .01), p[1] - (0 if a == 0 else .028), p[2]), .07, .03, m['cam'], r)
            for k in range(8): a = k / 8 * math.tau; kure((.196, math.sin(a) * .08, .02 + math.cos(a) * .08), .011, m['vur'])
            for i in (-1, 0, 1): boru([(.06 + .01, -.2, .03 + i * .035 - .0), (.12, -.17, .03 + i * .035)], .005, m['met'])
            sil((0, 0, .215), .035, .05, m['met']); kure((.02, -.1, .19), .04, m['met']); kure((.05, -.115, .2), .03, m['isik'])
        else:
            kure((0, 0, .01), .185, m['ana']); kure((.045, -.02, .01), .168, m['cam'], (1, 1, .92)); halka((.0, 0, .0), .187, .016, m['met'], (0, math.pi / 2 + .25, 0)); halka((0, 0, -.14), .14, .03, m['met'])
            kutu((-.03, 0, .18), (.2, .07, .05), m['met'], pah=.02); kutu((.08, 0, .185), (.03, .06, .035), m['isik'])
            boru([(-.1, -.15, -.05), (-.04, -.185, .05), (.02, -.17, .14)], .008, m['isik'])
            if L >= 11:
                for k in range(3): levha([(-.12 + k * .05, .17), (-.2 + k * .05, .25 - k * .01), (-.05 + k * .05, .19)], m['vur'], 0, .02)
        cek(f'kafa{L}', -.26, .28, -.24, .36, PP)
        # kol: omuz 0, el .56
        sahne(); m = ms(L); organik([kapsul((0, 0, 0), (.28, 0, -.015), .078, .06), kapsul((.28, 0, -.015), (.5, 0, .0), .06, .046)], m['ana'], .012); organik([kure((.55, 0, 0), .05, sc=(1.2, .8, .9)), kapsul((.56, -.02, .02), (.62, -.03, .02), .018, .016), kapsul((.56, -.02, -.01), (.625, -.03, -.015), .018, .015), kapsul((.54, -.03, .03), (.58, -.05, .055), .017, .014)], m['koyu'], .009, 3)
        halka((.5, 0, 0), .05, .014, m['vur'] if L > 2 else m['koyu'], (0, math.pi / 2, 0)); kure((.27, -.045, -.01), .045, m['met'] if L > 4 else m['koyu'], (1.1, .4, 1))
        if L >= 7: kure((.02, -.03, .02), .1, m['met'], (1, .7, .9))
        if L >= 10: boru([(.08, -.08, 0), (.25, -.07, 0), (.45, -.055, 0)], .007, m['isik'])
        cek(f'kol{L}', -.12, .68, -.13, .15, PP)
        # but ve baldır (ayak dahil)
        sahne(); m = ms(L); organik([kapsul((0, 0, 0), (.4, 0, 0), .1, .072)], m['ana'], .012); boru([(.05, -.1, .02), (.2, -.088, .02), (.38, -.072, .01)], .013, m['vur'] if L else m['koyu'])
        if L >= 5: kure((.4, -.05, 0), .062, m['met'], (1, .5, 1))
        cek(f'but{L}', -.13, .5, -.13, .13, PP)
        sahne(); m = ms(L); organik([kapsul((0, 0, 0), (.18, 0, -.012), .074, .066), kapsul((.18, 0, -.012), (.4, 0, 0), .066, .045)], m['ana'], .012); organik([kure((.43, 0, 0), .055), kapsul((.44, 0, 0), (.47, 0, .13), .05, .036)], m['lastik'], .012); halka((.38, 0, 0), .05, .014, m['koyu'], (0, math.pi / 2, 0))
        if L >= 6: kure((.16, -.04, -.01), .07, m['met'], (1.7, .5, .8))
        cek(f'baldir{L}', -.1, .54, -.12, .22, PP)
    f.__name__ = f'giysi{L}'; return f
def tup(L):
    def f():   # x boyunca, merkez 0, sırta oturur
        sahne(); m = ms(L); rk = [('7a7466', .6, .3), ('b8b23a', .4, 0), ('c8c9c6', .3, .8), ('2f6f8f', .35, 0), ('c95f2a', .35, 0), ('9aa3a8', .25, .9), ('b9793a', .25, 1), ('3c6b4a', .3, .2), ('d7dadb', .15, 1), ('30466b', .2, .6), ('c79b4d', .15, 1), ('22252c', .15, .8), ('e8ecec', .1, .6)][L]
        g = mat(hx(rk[0]), tuple(x * .6 for x in hx(rk[0])), 5, rk[1], rk[2], bump=.1, coat=.5); n = 1 if L < 4 else 2 if L < 9 else 3; u = .36 + .022 * L; r = .062 + .0035 * min(L, 6)
        for i in range(n):
            y = -.07 + i * .0 - (i % 2) * .06; z = (i - (n - 1) / 2) * r * 1.55
            p = [(0, -u / 2), (r * .7, -u / 2 + .01), (r, -u / 2 + .05), (r, u / 2 - .06), (r * .75, u / 2 - .015), (r * .3, u / 2 + .01), (r * .3, u / 2 + .05), (0, u / 2 + .05)]
            torna(p, g, yer=(0, y, z), rot=(0, math.pi / 2, 0)); sil((u / 2 + .06, y, z), .022, .05, m['met'], (0, math.pi / 2, 0)); sil((u / 2 + .06, y - .035, z), .02, .02, m['vur'], (math.pi / 2, 0, 0))
            for k in (-.25, .22): halka((k * u, y, z), r, .009, m['koyu'], (0, math.pi / 2, 0))
            if L > 6: halka((.0, y, z), r, .012, m['vur'], (0, math.pi / 2, 0))
        if n > 1: kutu((-.02, -.13, 0), (.05, .03, r * n * 1.3), m['met'])
        boru([(u / 2 + .07, -.08, 0), (u / 2 + .15, -.1, .03), (u / 2 + .2, -.1, -.03), (u / 2 + .19, -.08, -.1)], .013, m['lastik'])
        if L >= 5: sil((-u / 2 + .1, -.16, 0), .03, .03, m['met'], (math.pi / 2, 0, 0)); sil((-u / 2 + .1, -.18, 0), .023, .01, m['cam'] if L < 9 else m['isik'], (math.pi / 2, 0, 0))
        cek(f'tup{L}', -.4, .52, -.24, .24, PP)
    f.__name__ = f'tup{L}'; return f
def palet(L):
    def f():   # ayak bileği 0, +x uca
        sahne(); m = ms(L); rk = ['4a4a3c', '20262a', '2a5a70', 'c8a02c', 'b5452a', '2d6a4f', 'b87a3a', '3f4a55', '3aa0b0', '2b4f9a', '8a4fb0', 'e07a2a', 'd8f0ee'][L]
        u = .34 + .022 * L; g = .085 + .006 * L; p = mat(hx(rk), tuple(x * .5 for x in hx(rk)), 5, .4, .0 if L < 8 else .4, bump=.1, coat=.4)
        ct = .06 if L < 5 else -.07 if L < 9 else .11
        o = levha([(.0, -.04), (.12, -.05), (u * .8, -g), (u, -g * .8), (u - ct, 0), (u, g * .8), (u * .8, g), (.12, .05), (0, .04)], p, 0, .02)
        for s in (-1, 1): boru([(.02, -.015, s * .04), (.15, -.02, s * .055), (u * .8, -.015, s * g * .97), (u * .97, -.01, s * g * .82)], .012, m['koyu'], .006)
        for k in range(-1, 2): boru([(.13, -.012, k * .025), (u * .85, -.01, k * g * .5)], .006, m['vur'] if L > 3 else m['koyu'])
        organik([kure((.03, 0, 0), .06, sc=(1.5, 1, .9)), kure((.1, 0, 0), .05, sc=(1.3, .8, 1))], m['lastik'], .012)
        if L >= 9: boru([(.15, -.03, 0), (u * .5, -.03, 0), (u - ct - .03, -.02, 0)], .009, m['isik'])
        cek(f'palet{L}', -.08, .7, -.19, .19, PP)
    f.__name__ = f'palet{L}'; return f
def kesici(L):
    def f():   # kabza 0, uç +x
        sahne(); m = ms(L); tahta = mat(hx('6a4526'), hx('3c2412'), 8, .6, tip='dalga'); u = .3 + .014 * L
        if L <= 2: boru([(-.1, 0, 0), (u, 0, 0)], .018, tahta); boru([(u - .03, 0, -.13), (u, 0, 0), (u - .02, 0, .1)], [.008, .028, .012], m['met']); L and halka((.0, 0, 0), .02, .008, m['vur'], (0, math.pi / 2, 0))
        elif L <= 5:
            boru([(-.08, 0, 0), (u * .5, 0, 0)], .026, m['lastik']); levha([(u * .45, -.035), (u * .9, -.045), (u + .1, 0), (u * .9, .03), (u * .45, .035)], m['met'], 0, .022)
            for k in range(6): kure((u * .5 + k * .035, 0, -.042), .013, m['met'], n=2)
            sil((0, -.02, .04), .03, .05, m['vur'], (math.pi / 2, 0, 0)); 
            if L == 5: halka((u * .4, 0, 0), .035, .012, m['vur'], (0, math.pi / 2, 0))
        elif L <= 8:
            sil((.05, 0, 0), .05, .24, m['met'], (0, math.pi / 2, 0)); sil((.2, 0, 0), .06, .06, m['vur'], (0, math.pi / 2, 0)); sil((u * .5 + .18, 0, 0), .05, u * .75, m['met'], (0, math.pi / 2, 0), .006)
            pts = [(.24 + t / 60 * (u * .7), math.cos(t * .55) * .055 * (1 - t / 64), math.sin(t * .55) * .055 * (1 - t / 64)) for t in range(60)]; boru(pts, .008, m['koyu']); boru([(-.04, 0, 0), (-.06, 0, -.09)], .02, m['lastik'])
        else:
            kutu((.03, 0, 0), (.26, .08, .1), m['ana'], pah=.025); sil((.22, 0, 0), .038, .16, m['met'], (0, math.pi / 2, 0)); halka((.3, 0, 0), .042, .012, m['vur'], (0, math.pi / 2, 0)); boru([(.3, 0, 0), (u + .14, 0, 0)], .013, m['isik'], .003); boru([(-.04, 0, -.02), (-.06, 0, -.11)], .02, m['lastik']); 
            for k in range(3): kutu((-.03 + k * .05, -.045, .02), (.025, .01, .03), m['isik'], pah=.004)
        cek(f'kesici{L}', -.16, .66, -.17, .17, PP)
    f.__name__ = f'kesici{L}'; return f
def isitici(L):
    def f():   # göğüs kemeri birimi
        sahne(); m = ms(L); kor = mat(hx('ff7a2a' if L < 9 else 'ffc070'), emit=2 + L * .9, bump=0, ec=hx('ff6a1a' if L < 9 else 'ffb050')); b = .1 + .004 * L
        if L == 0: kutu((0, 0, 0), (.12, .05, .08), mat(hx('7a5a3a'), hx('4c3522'), 9, .8), pah=.03); boru([(-.05, -.03, 0), (.05, -.03, 0)], .006, m['met'])
        elif L <= 4:
            kutu((0, 0, 0), (b * 1.3, .06, b), m['koyu'], pah=.02)
            for k in range(1 + L // 2 + 1): boru([(-b * .5, -.035, -.025 + k * .024), (b * .5, -.035, -.025 + k * .024)], .006, kor)
        elif L <= 8: sil((0, 0, 0), b * .72, .06, m['met'], (math.pi / 2, 0, 0)); sil((0, -.03, 0), b * .52, .02, kor, (math.pi / 2, 0, 0)); [boru([(-b * .5, -.045, k * .025), (b * .5, -.045, k * .025)], .006, m['met']) for k in (-1, 0, 1)]
        else: kutu((0, 0, 0), (b * 1.5, .06, b * 1.05), m['met'], pah=.03); kure((0, -.02, 0), b * .42, kor, (1, .6, 1)); halka((0, -.03, 0), b * .46, .01, m['vur'], (math.pi / 2, 0, 0)); [kure((s * b * .62, -.03, 0), .014, kor) for s in (-1, 1)]
        cek(f'isitici{L}', -.14, .14, -.12, .12, PP)
    f.__name__ = f'isitici{L}'; return f
def canta(L):
    def f():   # kalçadan sarkar, üst orta 0
        sahne(); m = ms(L); r = .1 + .0085 * L; rk = ['8a7a55', '6b7a4a', 'a06a35', '3d5a4a', '8a3f2a', '35506a', '9a7a45', '454a50', '6a7a80', '2a3a5a', '5a3a60', '3a3030', 'c8ccc8'][L]
        k = mat(hx(rk), tuple(x * .45 for x in hx(rk)), 14, .75 if L < 7 else .45, bump=.35, bs=30, tip='voro' if L < 3 else 'noise')
        o = organik([kure((0, 0, -r * 1.15), r, sc=(1.1, .8, 1)), kure((0, 0, -r * .5), r * .7, sc=(1, .8, .9))], k, .014)
        if L < 3:
            for a in range(7): t = a / 7 * math.pi; boru([(math.cos(t) * r * .5, -math.sin(t) * r * .5, -.02), (math.cos(t) * r * 1.13, -math.sin(t) * r * .84, -r * 1.1), (math.cos(t) * r * .4, -math.sin(t) * r * .4, -r * 2.05)], .004, m['koyu'])
            for z in (.7, 1.1, 1.5): halka((0, 0, -r * z), r * (1.0 if z < 1 else 1.08 if z < 1.4 else 1), .004, m['koyu'])
        else:
            boru([(-r * 1.0, -r * .3, -r * .8), (0, -r * .86, -r * .9), (r * 1.0, -r * .3, -r * .8)], .012, m['koyu']); kutu((0, -r * .84, -r * .9), (.05, .02, .05), m['met'])
            if L > 5: kutu((0, -r * .78, -r * 1.45), (r * 1.1, .05, r * .6), m['koyu'], pah=.02); 
            if L > 8: boru([(-r * .5, -r * .9, -r * 1.45), (r * .5, -r * .9, -r * 1.45)], .007, m['isik'])
            if L > 7: [kutu((s * r * .9, -r * .3, -r * 1.2), (.03, .1, r * .9), m['met'], pah=.01) for s in (-1, 1)]
        halka((0, 0, -.015), r * .5, .014, m['met'] if L > 1 else m['koyu'])
        cek(f'canta{L}', -.26, .26, -.5, .05, PP)
    f.__name__ = f'canta{L}'; return f
for L in range(13):
    for g in (giysi, tup, palet, kesici, isitici, canta): gorev(g(L))
if __name__ == '__main__': calistir()
