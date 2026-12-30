# Tek tek çekilen görselleri kırpar, büyük yapraklara dizer, kaynak/resim içine yazar.
import os, json, glob, sys; from PIL import Image
C = os.environ['CIK']; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'kaynak', 'resim'); os.makedirs(H, exist_ok=True)
G = {'dalgic': [f'{p}{L}' for L in range(13) for p in ('govde', 'kafa', 'kol', 'but', 'baldir', 'tup', 'palet', 'kesici', 'isitici', 'canta')],
 'esya': 'kabuk inci kehribar mercan bakir parca gumus altin ametist aytasi akua obsidyen yakut opal elmas tarak bilezik fener yuzuk kolye ayna muhur kandil kupe bicak bros madalyon pusula yay conta recine boru kaucuk deri disli mercek celik aku titan kece tuz yedek fisek patlat sayfa'.split() + [f'fosil{i}_{j}' for i in range(6) for j in range(4)],
 'canli': 'sardalya sari lapina mavi orfoz palamut magara isikbalik buzbalik korbalik hayalet kopek derink orkinos fok kaplumbaga vatoz deniza mor deniza_kol mor_kol kestane mercan1 mercan2 mercan3 mercan4 mercan5 sunger anemon yildiz ot1 ot2 yosun tas1 tas2 tas3 tas4 buz1 buz2 baca korlu kurt isikli morlu kaburga kafatasi omur gemi direk capa top fici zincir can kayipdalgic'.split(),
 'kasaba': 'hava kayit alim donanim atolye koy market muze arsa tekne servi zeytin rihtim baba ag direk_l k_hava k_kayit k_alim k_donanim k_atolye k_koy k_market k_muze k_beko k_duru k_sarp k_yaman k_ilgin'.split(),
 'bekci': 'b_yengec b_kiskac b_bacak b_muren b_fener b_kaplum b_kapkafa b_yuzgec b_ahtapot b_dokunac goz'.split()}
OLCEK = {'goz': .8, 'kopek': .85, 'derink': .85, 'gemi': .95}; J = {}; W = 2048
for pg, (g, l) in enumerate(G.items()):
    P = []
    for a in l:
        im = Image.open(f'{C}/{a}.png').convert('RGBA'); j = json.load(open(f'{C}/{a}.json')); k = OLCEK.get(a, 1)
        if k != 1: im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); j = {q: v * k for q, v in j.items()}
        if a == 'goz':   # kenarları karanlığa yumuşakça karışır
            m = Image.new('L', im.size); px = m.load(); w, h = im.size
            for y in range(h):
                for x_ in range(w):
                    u = ((x_ / w * 2 - 1) ** 2 + (y / h * 2 - 1) ** 2) ** .5; px[x_, y] = max(0, min(255, int((1.02 - u) / .38 * 255)))
            from PIL import ImageChops; im.putalpha(ImageChops.multiply(im.getchannel('A'), m))
        tam = a in ('yosun', 'zincir', 'rihtim', 'deniza_kol', 'mor_kol')
        b = im.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox(); b = (b[0], 0, b[2], im.height) if tam else b
        if a == 'rihtim': b = (0, 0, im.width, im.height)
        im = im.crop(b); P.append((a, im, j['ax'] - b[0], j['ay'] - b[1], j['ppm']))
    P.sort(key=lambda t: -t[1].height); x = y = 5; h = 0; yer = []
    for t in P:
        if x + t[1].width + 5 > W: x = 5; y += h + 8; h = 0
        yer.append((t, x, y)); x += t[1].width + 8; h = max(h, t[1].height)
    HH = next(q for q in (256, 512, 1024, 2048, 4096) if q >= y + h + 5); o = Image.new('RGBA', (W, HH))
    for t, x, y in yer: o.paste(t[1], (x, y)); J[t[0]] = [pg, x, y, t[1].width, t[1].height, round(t[2], 1), round(t[3], 1), round(t[4], 2)]
    o.save(f'{H}/{g}.webp', quality=80, method=6, alpha_quality=85); print(g, o.size, os.path.getsize(f'{H}/{g}.webp') // 1024, 'KB')
json.dump(J, open(f'{H}/kareler.json', 'w'), separators=(',', ':'))
for f in glob.glob(f'{C}/doku_*.png'): n = os.path.basename(f)[:-4]; Image.open(f).save(f'{H}/{n}.webp', quality=78, method=6); print(n, os.path.getsize(f'{H}/{n}.webp') // 1024, 'KB')
for f in glob.glob(f'{C}/ic_*.png'): n = os.path.basename(f)[:-4]; (lambda q: q.crop((0, 0, q.width, round(q.height * (.89 if n[3:] in ('market', 'can', 'donanim') else 1)))))(Image.open(f).convert('RGB')).save(f'{H}/{n}.webp', quality=74, method=6); print(n, os.path.getsize(f'{H}/{n}.webp') // 1024, 'KB')
