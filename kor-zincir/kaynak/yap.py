# Parçaları tek dosyada (../index.html) birleştirir: python3 kaynak/yap.py
import base64, pathlib
k = pathlib.Path(__file__).parent
f = ''
for w in (600, 800):
    for u, r in (('l', 'U+0000-00FF,U+0131,U+2019,U+2026'), ('x', 'U+011E-011F,U+0130,U+015E-015F')):
        b = base64.b64encode((k / 'font' / f'bc{w}-{u}.woff2').read_bytes()).decode()
        f += f"@font-face{{font-family:'Barlow Condensed';font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{r}}}\n"
kod = '\n'.join((k / n).read_text() for n in ('kural.js', 'ses.js', 'cizim.js', 'arayuz.js'))
(k.parent / 'index.html').write_text((k / 'sayfa.html').read_text().replace('/*FONT*/', f).replace('/*KOD*/', kod))
