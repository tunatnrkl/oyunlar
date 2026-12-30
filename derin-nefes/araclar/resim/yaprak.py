# önizleme yaprağı: python yaprak.py çıktı.png ad1 ad2 ...
import sys, os; from PIL import Image
C = os.environ['CIK']; l = [Image.open(f'{C}/{a}.png').convert('RGBA') for a in sys.argv[2:]]
W = 1100; x = y = h = 0; P = []
for i in l:
    if x + i.width > W: x = 0; y += h + 6; h = 0
    P.append((x, y)); x += i.width + 6; h = max(h, i.height)
o = Image.new('RGBA', (W, y + h), (52, 84, 98, 255))
for i, p in zip(l, P): o.alpha_composite(i, p)
o.convert('RGB').save(sys.argv[1])
