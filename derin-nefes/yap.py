#!/usr/bin/env python3
"""kaynak/ içindekileri tek index.html dosyasında birleştirir."""
import base64, glob, json, os, re
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak')
oku = lambda *p: open(os.path.join(K, *p), encoding='utf8').read()
b64 = lambda *p: base64.b64encode(open(os.path.join(K, *p), 'rb').read()).decode()
yazi = ''
for ad, aile, kalin in (('sans-500', 'AlegS', 500), ('sans-800', 'AlegS', 800), ('serif-700', 'Aleg', 700)):
    for ek, ar in (('', 'U+0-FF,U+2212,U+2192,U+D7'), ('x', 'U+100-17F')):
        yazi += f"@font-face{{font-family:{aile};font-weight:{kalin};src:url(data:font/woff2;base64,{b64('yazi', ad + ek + '.woff2')}) format('woff2');unicode-range:{ar}}}\n"
res = {os.path.basename(f)[:-5]: 'data:image/webp;base64,' + b64('resim', os.path.basename(f)) for f in sorted(glob.glob(K + '/resim/*.webp'))}
kod = 'const KARE=' + oku('resim', 'kareler.json') + ';\nconst RES=' + json.dumps(res) + ';\n' + '\n'.join(oku(os.path.basename(f)) for f in sorted(glob.glob(K + '/[0-9]-*.js')))
assert '</script' not in kod
s = oku('sayfa.html').replace('/*YAZI*/', yazi).replace('/*KOD*/', kod)
dis = [u for u in re.findall(r'(?:src|href)\s*=\s*["\'](?!data:)([^"\'$]+)', s) if u.startswith(('http', '//'))]
assert not dis, dis
hedef = os.path.join(K, '..', 'index.html'); open(hedef, 'w', encoding='utf8').write(s); print('index.html', round(len(s) / 1e6, 2), 'MB')
